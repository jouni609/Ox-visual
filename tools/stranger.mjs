import { copyFileSync, existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { basename, dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const BOVINE = /\b(ox|oxen|bulls?|bullocks?|cows?|cattle|calf|calves|steers?|heifers?|bison|buffalo(?:es|s)?|yaks?|zebus?|aurochs|gaurs?|banteng|bovines?|longhorns?|watusi|minotaurs?|wisent)\b/i
const PASS = 5

const SLOTS = ['1', '2', '3', '4', '5']
const NEEDED = 4

const promptFor = (picturesDir) => [
  `Use only the image viewer on the files in ${picturesDir}. No commands or other files. Text was removed on purpose.`,
  'First open only 1-small.png through 5-small.png at native size (already reduced to 25%). Record your first impression of the main animal in each before opening any full image. Keep those answers unchanged.',
  'Then open 1.png through 5.png at full size and identify each main animal again. Use one English animal name per size or "none" if unclear. Do not list alternatives.',
  'Rate the drawing at full size from 0 to 10 on how well it works in its chosen style. 0–2 disconnected shapes, 3–4 unclear construction, 5–6 coherent, 7–8 professional, 9–10 outstanding. Stylization is welcome.',
  'Reply with compact JSON only. Include exactly five items keyed "1" through "5", all with the fields shown for item 1. Name the single weakest drawing overall.',
  '{"items":{"1":{"quarter":"animal or none","full":"animal or none","drawing":0,"tells":"what happens in one sentence","fault":"main visual issue or none"}},"weakest":1,"weakest_fault":"why in one sentence"}',
].join(' ')

const flagValue = (name) => {
  const idx = process.argv.indexOf(name)
  return idx >= 0 ? process.argv[idx + 1] : null
}

const cleanDir = (dirArg) => {
  if (!dirArg) {
    console.error('Usage: node tools/stranger.mjs --clean <staging-dir>')
    process.exit(2)
  }
  const abs = resolve(dirArg)
  const tmp = resolve(tmpdir())
  const base = basename(abs)
  if (!/^look-[a-zA-Z0-9]{6}$/.test(base) || dirname(abs) !== tmp) {
    console.error(`Refusing to delete ${abs}: expected a look-* folder inside ${tmp}.`)
    process.exit(2)
  }
  rmSync(abs, { recursive: true, force: true, maxRetries: 5, retryDelay: 300 })
  console.log(`Removed ${abs}`)
}

const readJson = (file) => JSON.parse(readFileSync(file, 'utf8').replace(/^\uFEFF/, ''))
const hasText = (value) => typeof value === 'string' && value.trim().length > 0

const scoreAnswers = (answersPath, mapPath) => {
  if (!answersPath) throw new Error('Usage: node tools/stranger.mjs --score <answers.json> [--map <manifest.json>]')
  const data = readJson(answersPath)
  const files = mapPath ? readJson(mapPath).files : SLOTS.map((key) => `${key}.png`)
  if (!Array.isArray(files) || files.length !== SLOTS.length || !files.every(hasText) || new Set(files).size !== SLOTS.length) {
    throw new Error('Expected five different files in the staging manifest.')
  }
  const { items, weakest, weakest_fault } = data
  if (!items || Object.keys(items).length !== SLOTS.length || !SLOTS.every((k) => Object.hasOwn(items, k))) {
    throw new Error('Expected exactly five items, keyed 1 through 5.')
  }
  if (!Number.isInteger(weakest) || !SLOTS.includes(String(weakest)) || !hasText(weakest_fault)) {
    throw new Error('Expected weakest (integer 1–5) and weakest_fault.')
  }

  const results = SLOTS.map((key, index) => {
    const { quarter, full, drawing, tells, fault } = items[key] ?? {}
    if (![quarter, full, tells, fault].every(hasText) || !Number.isFinite(drawing) || drawing < 0 || drawing > 10) {
      throw new Error(`Item ${key} requires quarter, full, tells, fault and a numeric drawing score from 0 to 10.`)
    }
    const seen = BOVINE.test(quarter) && BOVINE.test(full)
    const sound = drawing >= PASS
    const mark = !seen ? 'NO' : !sound ? 'WEAK' : 'OK'
    return { file: files[index], quarter, full, drawing, tells, fault, seen, sound, mark }
  })
  for (const r of results) {
    console.log(`${r.mark.padEnd(4)}  ${r.file}  25%: ${r.quarter}  full: ${r.full}  drawing: ${r.drawing}/10`)
    console.log(`      tells: ${r.tells}\n      fault: ${r.fault}`)
  }
  const good = results.filter((r) => r.mark === 'OK').length
  console.log(`Weakest drawing: ${files[weakest - 1]}. ${weakest_fault}`)
  console.log(`Bovine at both sizes: ${results.filter((r) => r.seen).length}/5. Drawing ≥ ${PASS}/10: ${results.filter((r) => r.sound).length}/5.`)
  console.log(`${good}/5 OK. At least ${NEEDED} pages must meet both criteria.`)
  process.exitCode = good >= NEEDED ? 0 : 1
}

const stagePairs = async (folder, files, picturesDir) => {
  const { chromium } = await import('@playwright/test')
  const browser = await chromium.launch()
  try {
    const page = await browser.newPage()
    for (const [i, file] of files.entries()) {
      const full = join(picturesDir, `${i + 1}.png`)
      copyFileSync(join(folder, file), full)
      const png = await page.evaluate(async (source) => {
        const image = new Image()
        image.src = 'data:image/png;base64,' + source
        await image.decode()
        const canvas = document.createElement('canvas')
        canvas.width = Math.max(1, Math.round(image.width / 4))
        canvas.height = Math.max(1, Math.round(image.height / 4))
        const context = canvas.getContext('2d')
        context.imageSmoothingQuality = 'high'
        context.drawImage(image, 0, 0, canvas.width, canvas.height)
        return canvas.toDataURL().split(',')[1]
      }, readFileSync(full, 'base64'))
      writeFileSync(join(picturesDir, `${i + 1}-small.png`), Buffer.from(png, 'base64'))
    }
  } finally {
    await browser.close()
  }
}

const stage = async (target) => {
  if (!target || target.startsWith('--')) throw new Error('Usage: node tools/stranger.mjs <set-id | folder-with-five-pngs>')
  const isSet = existsSync(join(ROOT, 'src/showcase/sets', target, 'manifest.js'))
  const folder = isSet ? join(ROOT, 'test-results/check', target) : resolve(target)
  const entries = existsSync(folder) ? readdirSync(folder) : []
  const blind = entries.filter((f) => /^blind-\d+\.png$/.test(f)).sort()
  const files = isSet || blind.length ? blind : entries.filter((f) => /^(?!sheet).*\.png$/i.test(f)).sort()
  if (files.length !== SLOTS.length || (blind.length && blind.some((f, i) => f !== `blind-${i + 1}.png`))) {
    throw new Error(isSet ? `Run node tools/check-set.mjs ${target} first. Expected blind-1.png through blind-5.png.` : 'Expected exactly five PNG files.')
  }

  const work = mkdtempSync(join(tmpdir(), 'look-'))
  const picturesDir = join(work, 'pictures')
  const mapPath = join(work, 'manifest.json')
  try {
    mkdirSync(picturesDir)
    await stagePairs(folder, files, picturesDir)
    writeFileSync(mapPath, JSON.stringify({ target, files, work, picturesDir }, null, 2))
  } catch (error) {
    cleanDir(work)
    throw error
  }

  console.log('Use one fresh peer of your own model for this round. No history, subject hints or external CLI. Stage 4 permits one conditional recheck.')
  console.log('Give the peer only the following prompt:\n')
  console.log(promptFor(picturesDir))
  console.log('\nPrivate instructions: save the reply and run the following commands for this round.')
  console.log(`  node tools/stranger.mjs --score <answers.json> --map "${mapPath}"`)
  console.log(`  node tools/stranger.mjs --clean "${work}"`)
  files.forEach((file, i) => console.log(`  ${i + 1} -> ${file}`))
}

try {
  if (process.argv.includes('--clean')) cleanDir(flagValue('--clean'))
  else if (process.argv.includes('--score')) {
    if (process.argv.includes('--map') && !flagValue('--map')) throw new Error('Missing --map path.')
    scoreAnswers(flagValue('--score'), flagValue('--map'))
  } else await stage(process.argv[2])
} catch (error) {
  console.error(error.message)
  process.exitCode = 2
}
