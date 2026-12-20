import { copyFileSync, existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { basename, dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const BOVINE = /\b(ox|oxen|bull|bullock|bulls|cow|cows|cattle|calf|calves|steer|heifer|bison|buffalo|yak|zebu|aurochs|gaur|banteng|bovine|longhorn|watusi|minotaur|wisent)\b/i
const PASS = 5
const ONE = 'Open the picture picture.png in the current folder with the image viewer tool. Do not run commands and do not open anything else. Text was removed from it on purpose. First say what you see at first glance, as a passer-by would. Then judge the drawing of the main animal as a strict art director who sees hundreds of illustrations: 0 to 2 means shapes stuck together, such as a ball with legs; 3 or 4 means clumsy, with broken anatomy or parts that do not join; 5 or 6 means simple but sound; 7 or 8 means a professional illustration; 9 or 10 means outstanding. A naive or stylised drawing can score high if it is done with control. Horns alone do not make a good drawing. Answer with compact JSON only: {"animal":"the main animal, one or two words, or none","doubt":"another animal it could be taken for, or none","tells":"what is going on in the picture or what it means, in one plain sentence, without naming the medium, the style or what it might advertise","drawing":number,"fault":"the worst fault in how the animal is drawn, naming the body part, in one sentence"}'
const ALL = (n) => `Open the ${n} pictures ${Array.from({ length: n }, (_, i) => `${i + 1}.png`).join(', ')} in the current folder with the image viewer tool. Do not run commands and do not open anything else. Text was removed from them on purpose. Judge them only as drawings, without being polite. Answer with compact JSON only: {"weakest":number,"fault":"the concrete drawing fault, in one or two sentences"}`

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
  const data = JSON.parse(readFileSync(resolve(answersPath), 'utf8'))
  const resolvedMap = mapPath || data.map || data.manifest
  const meta = resolvedMap && existsSync(resolvedMap) ? JSON.parse(readFileSync(resolve(resolvedMap), 'utf8')) : null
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

  const verdict = data.all || data.weakest || null
  if (verdict && verdict.weakest) {
    console.log(`\nWeakest drawing: ${nameOf(verdict.weakest)}. ${verdict.fault || ''}`)
  }

  const needed = Math.ceil(keys.length * 0.8)
  console.log(`\n${good} of ${keys.length} are OK: seen as a bovine, and drawn at ${PASS}/10 or better. ${needed} needed. Now compare each "tells" line with your own sentence for that picture.`)
  process.exitCode = good >= needed ? 0 : 1
}

const cleanArg = flagValue('--clean')
const scoreArg = flagValue('--score')

if (process.argv.includes('--clean')) {
  cleanDir(cleanArg)
} else if (process.argv.includes('--score')) {
  scoreAnswers(scoreArg, flagValue('--map'))
} else {
  const target = process.argv[2] && !process.argv[2].startsWith('--') ? process.argv[2] : 'test-results/draft'
  const times = Math.max(1, Number(flagValue('--times')) || 1)
  const checked = join(ROOT, 'test-results/check', target)
  const isSet = existsSync(join(ROOT, 'src/showcase/sets', target))
  const folder = isSet ? checked : resolve(target)
  const files = (existsSync(folder) ? readdirSync(folder) : [])
    .filter((f) => (isSet ? /^blind-\d+\.png$/ : /^(?!sheet).*\.png$/).test(f))
    .sort()

  if (!files.length) {
    console.error('Usage: node tools/stranger.mjs <folder with PNG files | set-id> [--times 3]')
    console.error('       node tools/stranger.mjs --score <answers.json> [--map <manifest.json>]')
    console.error('       node tools/stranger.mjs --clean <staging-dir>')
    console.error(isSet ? `Run node tools/check-set.mjs ${target} first.` : `No PNG files in ${folder}. Run node tools/sketch.mjs first.`)
    process.exit(2)
  }

  const work = mkdtempSync(join(tmpdir(), 'look-'))
  const rooms = []
  files.forEach((file, i) => {
    const slot = String(i + 1)
    const room = join(work, slot)
    mkdirSync(room)
    copyFileSync(join(folder, file), join(room, 'picture.png'))
    rooms.push({ slot, file, path: join(room, 'picture.png') })
  })

  let allDir = null
  if (files.length > 1) {
    allDir = join(work, 'all')
    mkdirSync(allDir)
    files.forEach((file, i) => copyFileSync(join(folder, file), join(allDir, `${i + 1}.png`)))
  }

  const mapPath = join(work, 'manifest.json')
  writeFileSync(mapPath, JSON.stringify({ target, files, times, work }, null, 2))

  console.log(`Staged ${files.length} blind ${files.length === 1 ? 'picture' : 'pictures'} in: ${work}`)
  console.log('')
  console.log('Do NOT call external CLIs (such as agy) or a different model family.')
  console.log('Use a fresh PEER SUBAGENT of your OWN model with no task history, no subject hints,')
  console.log('and only the staged neutral picture path below.')
  if (times > 1) {
    console.log(`Run ${times} separate fresh peer subagents per picture and store each slot as an array of ${times} JSON objects.`)
  }
  console.log('')
  console.log('Single-picture subagent rooms (one fresh subagent per picture):')
  for (const r of rooms) {
    console.log(`  [${r.slot}] ${r.path}`)
  }
  console.log('')
  console.log('Prompt for each single-picture subagent:')
  console.log(ONE)

  if (allDir) {
    console.log('')
    console.log(`Weakest-drawing comparison room (${files.length} files: 1.png..${files.length}.png in ${allDir}):`)
    console.log(ALL(files.length))
  }

  console.log('')
  console.log('Collect the JSON replies into a file (e.g. answers.json) keyed by "1", "2", ... (and optional "all"), then run:')
  console.log(`  node tools/stranger.mjs --score <answers.json> --map "${mapPath}"`)
  console.log(`  node tools/stranger.mjs --clean "${work}"`)
  console.log('')
  console.log('If your harness has no subagent tool, do not call an external model; open the staged neutral picture cold and answer the prompt yourself, and note that in test-results/notes.md.')
  console.log('')
  console.log('Keep this mapping private from the subagents:')
  for (const r of rooms) {
    console.log(`  ${r.slot} -> ${r.file}`)
  }
}
