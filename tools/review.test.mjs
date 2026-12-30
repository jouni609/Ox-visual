import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { copyFileSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { test } from 'node:test'
import { fileURLToPath } from 'node:url'
import { chromium } from '@playwright/test'

const tools = dirname(fileURLToPath(import.meta.url))
const run = (tool, args, expected = 0) => {
  const { status, stdout, stderr } = spawnSync(process.execPath, [tool, ...args], { encoding: 'utf8', timeout: 90000 })
  assert.equal(status, expected, stdout + stderr)
  return stdout + stderr
}

const workspace = (t) => {
  const results = join(tools, '..', 'test-results')
  mkdirSync(results, { recursive: true })
  const root = mkdtempSync(join(results, 'tools-test-'))
  t.after(() => rmSync(root, { recursive: true, force: true, maxRetries: 3 }))
  return root
}

const answers = () => ({
  items: Object.fromEntries([1, 2, 3, 4, 5].map((n) => [n, {
    quarter: 'cow', full: 'water buffalo', drawing: 5, tells: 'Walking', fault: 'none',
  }])),
  weakest: 2,
  weakest_fault: 'Unclear hoof',
})

test('incomplete or malformed reviews never count', (t) => {
  const file = join(workspace(t), 'answers.json')
  for (const change of [
    (a) => { a.items = { 1: a.items[1] } },
    (a) => { delete a.items[4] },
    (a) => { a.items[6] = a.items[1] },
    (a) => { delete a.items[1].quarter },
    (a) => { a.items[2].full = '' },
    (a) => { a.items[3].drawing = 11 },
    (a) => { a.items[3].drawing = '7' },
    (a) => { a.weakest = 6 },
  ]) {
    const data = answers()
    change(data)
    writeFileSync(file, JSON.stringify(data))
    run(join(tools, 'stranger.mjs'), ['--score', file], 2)
  }
})

test('the same four pages must pass at both sizes and meet the drawing threshold', (t) => {
  const file = join(workspace(t), 'answers.json')
  const data = answers()
  const score = (status) => {
    writeFileSync(file, JSON.stringify(data))
    return run(join(tools, 'stranger.mjs'), ['--score', file], status)
  }
  assert.match(score(0), /5\/5 OK/)
  data.items[1].quarter = 'goat'
  assert.match(score(0), /4\/5 OK/)
  data.items[2].full = 'none'
  assert.match(score(1), /3\/5 OK/)
  data.items[2].full = 'yak'
  data.items[2].drawing = 4
  assert.match(score(1), /WEAK[\s\S]*both sizes: 4\/5.*Drawing ≥ 5\/10: 4\/5[\s\S]*3\/5 OK/)
})

test('still artwork, registry order, hidden text and paired review files', async (t) => {
  const root = workspace(t)
  const sets = join(root, 'src/showcase/sets')
  const id = 'ox-sample'
  const dir = join(sets, id)
  const check = join(root, 'tools/check-set.mjs')
  const stranger = join(root, 'tools/stranger.mjs')
  mkdirSync(dirname(check), { recursive: true })
  mkdirSync(dir, { recursive: true })
  copyFileSync(join(tools, 'check-set.mjs'), check)
  copyFileSync(join(tools, 'stranger.mjs'), stranger)
  writeFileSync(join(root, 'package.json'), '{"type":"module"}')
  writeFileSync(join(sets, 'index.js'), "import sample from './ox-sample/manifest.js'\nexport const SETS = [{ id: 'other' }, sample]")
  writeFileSync(join(dir, 'manifest.js'), `export default {
    id: 'ox-sample', name: 'OX SAMPLE', credit: 'Designed by Model',
    designs: [1,2,3,4,5].map(n => ({ id: String(n), name: String(n) }))
  }`)
  const readme = join(root, 'README.md')
  const summary = '## The sets\n<summary><strong>OX SAMPLE</strong> · designed by Model</summary>\n'
  writeFileSync(readme, summary)
  const html = join(root, 'index.html')
  const page = `<!doctype html><meta charset="utf-8"><div class="theme-stage">
    <main class="th-ox-sample-test" style="position:relative;overflow-x:hidden;min-height:100vh">
      <h1>Title</h1><p>SET 3 · DESIGNED BY MODEL</p>
      <svg><text x="0" y="20">Letter</text><path data-blind-text id="th-ox-sample-letter" d="M0 0H90V90H0Z"/></svg>
      <canvas data-blind-text id="ox-sample-label" style="background:black"></canvas>
    </main></div>`
  writeFileSync(html, page)
  run(check, [id])
  const output = run(stranger, [id])
  const map = output.match(/--map "(.+)"/)[1]
  const { picturesDir, work } = JSON.parse(readFileSync(map, 'utf8'))
  t.after(() => {
    run(join(tools, 'stranger.mjs'), ['--clean', work])
    assert.equal(existsSync(work), false)
  })
  assert.equal(readdirSync(picturesDir).length, 10)
  for (let i = 1; i <= 5; i++) {
    for (const [suffix, width, height] of [['', 1440, 900], ['-small', 360, 225]]) {
      const png = readFileSync(join(picturesDir, i + suffix + '.png'))
      assert.deepEqual([png.readUInt32BE(16), png.readUInt32BE(20)], [width, height])
    }
  }
  const browser = await chromium.launch()
  try {
    const blank = await browser.newPage({ viewport: { width: 1440, height: 900 } })
    assert.ok(readFileSync(join(picturesDir, '1.png')).equals(await blank.screenshot()), 'Lettering survived blind capture')
  } finally {
    await browser.close()
  }
  const reply = join(root, 'answers.json')
  writeFileSync(reply, JSON.stringify(answers()))
  assert.match(run(stranger, ['--score', reply, '--map', map]), /Weakest drawing: blind-2.png/)
  writeFileSync(readme, summary.replace('OX SAMPLE', 'OX OTHER'))
  writeFileSync(html, page.replace('th-ox-sample-letter', 'unscoped') + `<style>
    @keyframes move { to {transform:translateX(120px)} }
    h1 {animation:move 3s linear infinite}
  </style>`)
  const errors = run(check, [id], 1)
  assert.match(errors, /missing summary/)
  assert.match(errors, /id without the set prefix/)
  assert.match(errors, /still moves under prefers-reduced-motion/)
})
