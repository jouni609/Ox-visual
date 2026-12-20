import { spawn } from 'node:child_process'
import { copyFileSync, existsSync, mkdirSync, mkdtempSync, readdirSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const MODEL = 'gemini-4-neon-high'
const target = process.argv[2] || 'test-results/draft'
const times = Math.max(1, Number(process.argv[process.argv.indexOf('--times') + 1]) || 1)

const checked = join(ROOT, 'test-results/check', target)
const isSet = existsSync(join(ROOT, 'src/showcase/sets', target))
const folder = isSet ? checked : resolve(target)
const files = (existsSync(folder) ? readdirSync(folder) : []).filter((f) => (isSet ? /^blind-\d+\.png$/ : /^(?!sheet).*\.png$/).test(f)).sort()

if (!files.length) {
  console.error('Usage: node tools/stranger.mjs <folder with PNG files | set-id> [--times 3]')
  console.error(isSet ? `Run node tools/check-set.mjs ${target} first.` : `No PNG files in ${folder}. Run node tools/sketch.mjs first.`)
  process.exit(2)
}

const BOVINE = /\b(ox|oxen|bull|bullock|bulls|cow|cows|cattle|calf|calves|steer|heifer|bison|buffalo|yak|zebu|aurochs|gaur|banteng|bovine|longhorn|watusi|minotaur|wisent)\b/i
const PASS = 5
const ONE = 'Open the picture picture.png in the current folder with the image viewer tool. Do not run commands and do not open anything else. Text was removed from it on purpose. First say what you see at first glance, as a passer-by would. Then judge the drawing of the main animal as a strict art director who sees hundreds of illustrations: 0 to 2 means shapes stuck together, such as a ball with legs; 3 or 4 means clumsy, with broken anatomy or parts that do not join; 5 or 6 means simple but sound; 7 or 8 means a professional illustration; 9 or 10 means outstanding. A naive or stylised drawing can score high if it is done with control. Horns alone do not make a good drawing. Answer with compact JSON only: {"animal":"the main animal, one or two words, or none","doubt":"another animal it could be taken for, or none","tells":"what is going on in the picture or what it means, in one plain sentence, without naming the medium, the style or what it might advertise","drawing":number,"fault":"the worst fault in how the animal is drawn, naming the body part, in one sentence"}'
const ALL = (n) => `Open the ${n} pictures ${Array.from({ length: n }, (_, i) => `${i + 1}.png`).join(', ')} in the current folder with the image viewer tool. Do not run commands and do not open anything else. Text was removed from them on purpose. Judge them only as drawings, without being polite. Answer with compact JSON only: {"weakest":number,"fault":"the concrete drawing fault, in one or two sentences"}`

const work = mkdtempSync(join(tmpdir(), 'look-'))
const original = (i) => join(work, `original-${i}.png`)
files.forEach((f, i) => copyFileSync(join(folder, f), original(i)))

const ask = (cwd, question) => new Promise((done, fail) => {
  const child = spawn('agy', ['-p', question, '--model', MODEL, '--sandbox', '--output-format', 'json'], { cwd, stdio: ['ignore', 'pipe', 'pipe'], windowsHide: true })
  let out = ''
  let err = ''
  const timer = setTimeout(() => { child.kill(); fail(new Error('no answer in four minutes')) }, 240_000)
  child.stdout.on('data', (d) => { out += d })
  child.stderr.on('data', (d) => { err += d })
  child.on('error', (e) => { clearTimeout(timer); fail(e) })
  child.on('close', () => {
    clearTimeout(timer)
    try {
      done(JSON.parse(JSON.parse(out).response.match(/\{[\s\S]*\}/)[0]))
    } catch {
      fail(new Error((err || out || 'empty answer').trim().slice(0, 200)))
    }
  })
})

const retry = async (cwd, question) => {
  try { return await ask(cwd, question) } catch (e) { if (e.code === 'ENOENT') throw e; return ask(cwd, question) }
}

const jobs = files.flatMap((file, i) => Array.from({ length: times }, (_, t) => ({ file, i, t })))
const answers = files.map(() => [])
let missing = null

const look = async ({ i, t }) => {
  const room = join(work, `${i}-${t}`)
  try {
    mkdirSync(room)
    copyFileSync(original(i), join(room, 'picture.png'))
    answers[i].push(await retry(room, ONE))
  } catch (e) { missing = e }
}

try {
  await Promise.all([0, 1, 2, 3].map(async () => { while (jobs.length && missing?.code !== 'ENOENT') await look(jobs.shift()) }))

  if (missing?.code === 'ENOENT') {
    console.log('The judge (agy) is not installed here. Copy each picture to a new folder outside this repository, name it picture.png,')
    console.log('and give it to another model or a subagent that knows nothing about your task, with this question:\n')
    console.log(ONE)
    console.log('\nIf you cannot reach anyone else, answer it yourself as if the picture were someone else\'s work.')
    process.exitCode = 3
  } else {
    let good = 0
    files.forEach((file, i) => {
      const said = answers[i]
      const yes = said.filter((a) => BOVINE.test(a.animal)).length
      const grade = said.map((a) => Number(a.drawing) || 0).sort((x, y) => x - y)[Math.floor(said.length / 2)]
      const seen = yes * 2 > said.length
      const mark = !said.length ? '??  ' : !seen ? 'NO  ' : grade < PASS ? 'WEAK' : 'OK  '
      if (mark === 'OK  ') good++
      console.log(`${mark}  ${file}  ${said.length ? `drawing ${grade}/10` : `no answer: ${missing?.message}`}${times > 1 ? `, bovine in ${yes} of ${said.length}` : ''}`)
      for (const a of said) {
        console.log(`      sees:  ${a.animal}${a.doubt && !/^none$/i.test(a.doubt) ? `, or perhaps ${a.doubt}` : ''}`)
        console.log(`      tells: ${a.tells}`)
        console.log(`      fault: ${a.fault}`)
      }
    })
    if (files.length > 1) {
      const room = join(work, 'all')
      mkdirSync(room)
      files.forEach((_, i) => copyFileSync(original(i), join(room, `${i + 1}.png`)))
      const verdict = await retry(room, ALL(files.length)).catch(() => null)
      if (verdict) console.log(`\nWeakest drawing: ${files[verdict.weakest - 1]}. ${verdict.fault}`)
    }
    const needed = Math.ceil(files.length * 0.8)
    console.log(`\n${good} of ${files.length} are OK: seen as a bovine, and drawn at ${PASS}/10 or better. ${needed} needed. Now compare each "tells" line with your own sentence for that picture.`)
    process.exitCode = good >= needed ? 0 : 1
  }
} finally {
  try { rmSync(work, { recursive: true, force: true, maxRetries: 5, retryDelay: 300 }) } catch { process.exitCode ??= 0 }
}
