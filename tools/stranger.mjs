import { copyFileSync, existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { basename, dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const BOVINE = /\b(ox|oxen|bull|bullock|bulls|cow|cows|cattle|calf|calves|steer|heifer|bison|buffalo|yak|zebu|aurochs|gaur|banteng|bovine|longhorn|watusi|minotaur|wisent)\b/i
const PASS = 5

const promptFor = (picturesDir, count) => {
  const names = Array.from({ length: count }, (_, i) => `${i + 1}.png`).join(', ')
  return [
    `Open the ${count} pictures (${names}) in ${picturesDir} with the image viewer tool (in parallel if supported).`,
    'Do not run commands and do not open any other files. Text was removed on purpose.',
    'Keep this quick: give your honest first-glance read of each picture, grade the main animal drawing from 0 to 10 (0-2 shapes stuck together; 3-4 clumsy or broken anatomy; 5-6 simple but sound; 7-8 professional; 9-10 outstanding; horns alone do not make a good drawing), and name the single weakest drawing overall.',
    'Reply with compact JSON only:',
    '{"items":{"1":{"animal":"main animal, 1-2 words or none","tells":"what is going on in one short sentence","drawing":0,"fault":"worst drawing fault naming a body part, one short sentence"}},"weakest":1,"weakest_fault":"why it is the weakest, one short sentence"}',
  ].join(' ')
}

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
  if (!base.startsWith('look-') || !abs.startsWith(tmp)) {
    console.error(`Refusing to delete ${abs}: expected a look-* folder inside ${tmp}.`)
    process.exit(2)
  }
  rmSync(abs, { recursive: true, force: true, maxRetries: 5, retryDelay: 300 })
  console.log(`Removed ${abs}`)
}

const scoreAnswers = (answersPath, mapPath) => {
  if (!answersPath || !existsSync(answersPath)) {
    console.error('Usage: node tools/stranger.mjs --score <answers.json> [--map <manifest.json>]')
    process.exit(2)
  }
  const readJson = (p) => JSON.parse(readFileSync(resolve(p), 'utf8').replace(/^\uFEFF/, ''))
  const data = readJson(answersPath)
  const resolvedMap = mapPath || data.map || data.manifest
  const meta = resolvedMap && existsSync(resolvedMap) ? readJson(resolvedMap) : null
  const nameOf = (slot) => meta?.files?.[Number(slot) - 1] || `${slot}.png`

  const rawItems = data.items || (Array.isArray(data) ? Object.fromEntries(data.map((v, i) => [String(i + 1), v])) : data)
  const keys = Object.keys(rawItems)
    .filter((k) => /^\d+$/.test(k))
    .sort((a, b) => Number(a) - Number(b))

  if (!keys.length) {
    console.error('No numbered entries ("1", "2", ...) found in answers JSON.')
    process.exit(2)
  }

  let good = 0
  for (const key of keys) {
    const entry = rawItems[key]
    const said = Array.isArray(entry) ? entry : entry ? [entry] : []
    const file = nameOf(key)
    const yes = said.filter((a) => BOVINE.test(String(a?.animal || ''))).length
    const grade = said.length
      ? said.map((a) => Number(a?.drawing) || 0).sort((x, y) => x - y)[Math.floor(said.length / 2)]
      : 0
    const seen = said.length > 0 && yes * 2 > said.length
    const mark = !said.length ? '??  ' : !seen ? 'NO  ' : grade < PASS ? 'WEAK' : 'OK  '
    if (mark === 'OK  ') good++
    console.log(`${mark}  ${file}  ${said.length ? `drawing ${grade}/10` : 'no answer'}${said.length > 1 ? `, bovine in ${yes} of ${said.length}` : ''}`)
    for (const a of said) {
      const doubt = a?.doubt && !/^none$/i.test(String(a.doubt)) ? `, or perhaps ${a.doubt}` : ''
      console.log(`      sees:  ${a?.animal ?? 'none'}${doubt}`)
      console.log(`      tells: ${a?.tells ?? ''}`)
      console.log(`      fault: ${a?.fault ?? ''}`)
    }
  }

  const weakestSlot = typeof data.weakest === 'number' || typeof data.weakest === 'string'
    ? data.weakest
    : data.all?.weakest || data.weakest?.weakest || null
  const weakestFault = data.weakest_fault || data.all?.fault || data.weakest?.fault || ''
  if (weakestSlot) {
    console.log(`\nWeakest drawing: ${nameOf(weakestSlot)}. ${weakestFault}`.trimEnd())
  }

  const needed = Math.ceil(keys.length * 0.8)
  console.log(`\n${good} of ${keys.length} are OK: seen as a bovine, and drawn at ${PASS}/10 or better. ${needed} needed. Compare each "tells" line with your own sentence.`)
  process.exitCode = good >= needed ? 0 : 1
}

const cleanArg = flagValue('--clean')
const scoreArg = flagValue('--score')

if (process.argv.includes('--clean')) {
  cleanDir(cleanArg)
} else if (process.argv.includes('--score')) {
  scoreAnswers(scoreArg, flagValue('--map'))
} else {
  const target = process.argv[2] && !process.argv[2].startsWith('--') ? process.argv[2] : null
  if (!target) {
    console.error('Usage: node tools/stranger.mjs <set-id | folder-with-pngs>')
    console.error('       node tools/stranger.mjs --score <answers.json> [--map <manifest.json>]')
    console.error('       node tools/stranger.mjs --clean <staging-dir>')
    process.exit(2)
  }

  const checked = join(ROOT, 'test-results/check', target)
  const isSet = existsSync(join(ROOT, 'src/showcase/sets', target))
  const folder = isSet ? checked : resolve(target)
  const files = (existsSync(folder) ? readdirSync(folder) : [])
    .filter((f) => (isSet ? /^blind-\d+\.png$/ : /^(?!sheet).*\.png$/).test(f))
    .sort()

  if (!files.length) {
    console.error(isSet ? `Run node tools/check-set.mjs ${target} first.` : `No PNG files in ${folder}.`)
    process.exit(2)
  }

  const work = mkdtempSync(join(tmpdir(), 'look-'))
  const picturesDir = join(work, 'pictures')
  mkdirSync(picturesDir)
  files.forEach((file, i) => copyFileSync(join(folder, file), join(picturesDir, `${i + 1}.png`)))

  const mapPath = join(work, 'manifest.json')
  writeFileSync(mapPath, JSON.stringify({ target, files, work, picturesDir }, null, 2))

  console.log(`Staged ${files.length} blind ${files.length === 1 ? 'picture' : 'pictures'} in: ${picturesDir}`)
  console.log('')
  console.log('Run AT MOST ONE fresh peer subagent of your OWN model (no task history, no subject hints, no external CLI).')
  console.log('Give it only the prompt below:')
  console.log('')
  console.log(promptFor(picturesDir, files.length))
  console.log('')
  console.log('Save its JSON reply (e.g. test-results/review.json), then run:')
  console.log(`  node tools/stranger.mjs --score <answers.json> --map "${mapPath}"`)
  console.log(`  node tools/stranger.mjs --clean "${work}"`)
  console.log('')
  console.log('If your harness has no subagent tool, open the staged pictures cold yourself, answer the JSON prompt, and note that in test-results/notes.md.')
  console.log('')
  console.log('Private mapping (do not share with the subagent):')
  files.forEach((file, i) => console.log(`  ${i + 1}.png -> ${file}`))
}
