import { mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, existsSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { build, preview } from 'vite'
import { chromium } from '@playwright/test'

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const SETS_DIR = join(ROOT, 'src/showcase/sets')
const setId = process.argv[2]

if (!setId || !existsSync(join(SETS_DIR, setId, 'manifest.js'))) {
  console.error('Usage: node tools/check-set.mjs <set-id>')
  console.error('Sets: ' + readdirSync(SETS_DIR).filter((d) => !d.includes('.')).join(', '))
  process.exit(2)
}

process.chdir(ROOT)
const results = []
const report = (level, where, text) => results.push({ level, where, text })
const fail = (where, text) => report('FAIL', where, text)
const warn = (where, text) => report('WARN', where, text)

const dir = join(SETS_DIR, setId)
const manifest = (await import(pathToFileURL(join(dir, 'manifest.js')).href)).default
const { SETS } = await import('../src/showcase/sets/index.js')
const readme = readFileSync(join(ROOT, 'README.md'), 'utf8')
const html = readFileSync(join(ROOT, 'index.html'), 'utf8')
const author = (manifest.credit || '').replace(/^Designed by /, '')
const position = SETS.indexOf(manifest)
const expectedNumber = position + 2
const hasPrefix = (name) => name.startsWith(setId) || name.startsWith(`th-${setId}`)

if (manifest.id !== setId) fail('manifest', `id is "${manifest.id}", expected "${setId}"`)
if (manifest.designs?.length !== 5) fail('manifest', `${manifest.designs?.length ?? 0} designs, expected 5`)
if (!/^Designed by \S/.test(manifest.credit || '')) fail('manifest', 'credit must read "Designed by <name>"')
if (position < 0) fail('index.js', 'the set is not registered in SETS')
const section = readme.split(/^## The sets\s*$/m)[1]?.split(/^## /m)[0] ?? ''
const summaries = [...section.matchAll(/<summary>\s*<strong>([^<]+)<\/strong>\s*·\s*designed by ([^<]+)<\/summary>/g)]
const decode = (value) => value.trim().replaceAll('&amp;', '&')
if (!summaries.some(([, name, credit]) => decode(name) === manifest.name && decode(credit) === author)) {
  fail('README', `missing summary for "${manifest.name}" designed by ${author} under "The sets"`)
}

const files = readdirSync(dir)
const TRACKER_NAMES = /(snowplow|analytics|tracker|tracking|pixel|banner|advert|beacon|sponsor|popup|telemetry)/i
const FORBIDDEN = [
  [/<(input|select|textarea|form)\b/, 'form control'],
  [/<img\b|<image\b|url\(\s*['"]?(https?:|data:image)/, 'external or embedded image'],
  [/\b(fetch|XMLHttpRequest|WebSocket|EventSource)\s*\(/, 'network call'],
  [/import\s+(\*\s+as\s+)?React\b/, 'React import'],
  [/\p{Extended_Pictographic}/u, 'emoji or dingbat'],
]

for (const file of files) {
  const text = readFileSync(join(dir, file), 'utf8')
  if (TRACKER_NAMES.test(file)) warn(file, 'ad blockers may block this file name')
  if (/\/\*[\s\S]*?\*\//.test(text) || (!file.endsWith('.css') && /(^|[\s;{}])\/\/(?!\S*\.\w+\/)/m.test(text))) fail(file, 'code comment')
  for (const [pattern, label] of FORBIDDEN) if (pattern.test(text)) fail(file, label)
  if (file.endsWith('.css')) {
    const selectors = text.replace(/\{[^{}]*\}/g, '{}')
    const stray = [...new Set([...selectors.matchAll(/\.([a-zA-Z][\w-]*)/g)].map((m) => m[1]))].filter((c) => !hasPrefix(c))
    if (stray.length) fail(file, `class without the set prefix: ${stray.slice(0, 4).join(', ')}`)
    if (!/\S+\s+::selection/.test(text)) fail(file, 'no descendant ::selection style')
  }
  for (const m of text.matchAll(/font-family:\s*['"]([^'"]+)['"]/g)) {
    if (!html.includes(`family=${m[1].replace(/ /g, '+')}`)) fail(file, `font not loaded in index.html: ${m[1]}`)
  }
}

const out = join(ROOT, 'test-results/check', setId)
mkdirSync(out, { recursive: true })
const dist = mkdtempSync(join(tmpdir(), 'ox-check-'))
let server
let browser

const BLIND = `
  body *, body *::before, body *::after { -webkit-text-fill-color: transparent !important; -webkit-text-stroke-color: transparent !important; text-shadow: none !important; text-decoration-color: transparent !important; }
  svg text, svg text *, [data-blind-text], [data-blind-text] * { visibility: hidden !important; }
  .ui-cluster { display: none !important; }
`

try {
  await build({ root: ROOT, logLevel: 'error', build: { outDir: dist, emptyOutDir: true } })
  server = await preview({ root: ROOT, logLevel: 'error', build: { outDir: dist }, preview: { port: 4390, strictPort: false } })
  const url = server.resolvedUrls.local[0]
  browser = await chromium.launch()

  const open = async (design, width, height, reducedMotion = 'no-preference') => {
    const context = await browser.newContext({ viewport: { width, height }, reducedMotion })
    await context.addInitScript(([s, d]) => localStorage.setItem('ox-showcase-v2', JSON.stringify({ set: s, last: { [s]: d } })), [setId, design.id])
    const page = await context.newPage()
    const errors = []
    page.on('pageerror', (e) => errors.push(String(e)))
    page.on('console', (m) => m.type() === 'error' && errors.push(m.text()))
    await page.goto(url)
    await page.waitForSelector('.theme-stage h1', { timeout: 10000 }).catch(() => errors.push('the page has no <h1> or did not load'))
    await page.evaluate(() => document.fonts.ready)
    await page.waitForTimeout(2600)
    return { context, page, errors }
  }

  const inspect = (page) => page.evaluate(() => {
    const stage = document.querySelector('.theme-stage')
    const visible = (r) => r.width > 0 && r.height > 0
    const dock = [...document.querySelectorAll('.ui-cluster > *')].map((e) => e.getBoundingClientRect())
    const underDock = (r) => dock.some((d) => r.left < d.right - 1 && r.right > d.left + 1 && r.top < d.bottom - 1 && r.bottom > d.top + 1)
    const signed = [...stage.querySelectorAll('*')].filter((e) => /SET \d+ · DESIGNED BY \S/.test(e.textContent.replace(/\s+/g, ' ')))
    const signature = signed.at(-1)
    const textRects = (e) => {
      const range = document.createRange()
      range.selectNodeContents(e)
      const style = getComputedStyle(e)
      const pen = new OffscreenCanvas(1, 1).getContext('2d')
      pen.font = `${style.fontStyle} ${style.fontWeight} ${style.fontSize} ${style.fontFamily}`
      const ink = pen.measureText(e.textContent)
      const slack = style.writingMode.startsWith('vertical') ? 0 : Math.max(0, ink.fontBoundingBoxDescent - ink.actualBoundingBoxDescent)
      return [...range.getClientRects()].filter(visible).map((r) => ({ left: r.left, right: r.right, top: r.top, bottom: r.bottom - slack }))
    }
    const hidden = []
    for (const e of stage.querySelectorAll('h1, h2, p')) {
      const style = getComputedStyle(e)
      if (style.visibility === 'hidden' || style.opacity === '0') continue
      if (document.documentElement.scrollHeight <= innerHeight + 4 && textRects(e).some(underDock)) hidden.push(`${e.tagName.toLowerCase()} "${e.textContent.trim().slice(0, 30)}"`)
    }
    const root = stage.firstElementChild
    const style = root ? getComputedStyle(root) : {}
    return {
      h1: stage.querySelectorAll('h1').length,
      overflow: document.documentElement.scrollWidth - innerWidth,
      root: root?.getAttribute('class') || '',
      rootStyle: `${style.position} ${style.overflowX}`,
      signature: signature?.textContent.replace(/\s+/g, ' ').match(/SET (\d+) · DESIGNED BY .*/)?.slice(0, 2),
      signatureUnderDock: signature ? textRects(signature).some(underDock) : false,
      hidden,
      ids: [...stage.querySelectorAll('[id]')].map((e) => e.id),
      words: stage.innerText.split(/\s+/).filter(Boolean).length,
    }
  })

  const helper = await (await browser.newContext()).newPage()
  const dataUrl = (buffer) => `data:image/png;base64,${buffer.toString('base64')}`
  const difference = (a, b) => helper.evaluate(async ([x, y]) => {
    const pixels = async (src) => {
      const image = new Image()
      image.src = src
      await image.decode()
      const canvas = new OffscreenCanvas(image.width, image.height)
      const g = canvas.getContext('2d')
      g.drawImage(image, 0, 0)
      return g.getImageData(0, 0, image.width, image.height).data
    }
    const [p, q] = await Promise.all([pixels(x), pixels(y)])
    let changed = 0
    for (let i = 0; i < p.length; i += 4) if (Math.abs(p[i] - q[i]) + Math.abs(p[i + 1] - q[i + 1]) + Math.abs(p[i + 2] - q[i + 2]) > 30) changed++
    return (100 * changed) / (p.length / 4)
  }, [dataUrl(a), dataUrl(b)])

  const shots = Object.fromEntries(manifest.designs.map((d) => [d.id, {}]))
  const jobs = manifest.designs.flatMap((design) => [
    async () => {
      const { context, page, errors } = await open(design, 1440, 900)
      const first = await page.screenshot()
      const info = await inspect(page)
      await page.addStyleTag({ content: BLIND })
      await page.waitForTimeout(150)
      const blind = await page.screenshot()
      Object.assign(shots[design.id], { desktop: first, blind })
      await context.close()
      judge(design, 'desktop', info, errors)
      if (!info.root.split(' ').some((c) => c.startsWith(`th-${setId}-`))) fail(design.name, `root class must start with th-${setId}-`)
      if (!/^relative (hidden|clip)$/.test(info.rootStyle)) fail(design.name, `root needs position: relative and overflow-x: hidden or clip, has "${info.rootStyle}"`)
      const strayIds = info.ids.filter((id) => !hasPrefix(id))
      if (strayIds.length) fail(design.name, `id without the set prefix: ${strayIds.slice(0, 4).join(', ')}`)
      if (info.words > 60) warn(design.name, `${info.words} words on the page`)
    },
    async () => {
      const { context, page, errors } = await open(design, 375, 812)
      const mobile = await page.screenshot()
      Object.assign(shots[design.id], { mobile })
      judge(design, 'mobile', await inspect(page), errors)
      await context.close()
    },
    async () => {
      const { context, page } = await open(design, 1440, 900, 'reduce')
      const first = await page.screenshot()
      let motion = 0
      for (const delay of [380, 530]) {
        await page.waitForTimeout(delay)
        motion = Math.max(motion, await difference(first, await page.screenshot()))
      }
      if (motion > 0.05) fail(design.name, `still moves under prefers-reduced-motion (${motion.toFixed(2)} % of the pixels)`)
      await context.close()
    },
  ])

  const judge = (design, size, info, errors) => {
    const where = `${design.name}, ${size}`
    for (const e of new Set(errors)) fail(where, `console: ${e.slice(0, 140)}`)
    if (info.h1 !== 1) fail(where, `${info.h1} <h1> elements, expected 1`)
    if (info.overflow > 0) fail(where, `${info.overflow} px of horizontal overflow`)
    if (!info.signature) fail(where, 'no signature "SET <n> · DESIGNED BY <NAME>"')
    else {
      if (info.signature[0].trim() !== `SET ${info.signature[1]} · DESIGNED BY ${author.toUpperCase()}`) fail(where, `signature reads "${info.signature[0].slice(0, 60)}", credit says "${author}"`)
      if (Number(info.signature[1]) !== expectedNumber) fail(where, `signed as set ${info.signature[1]}, expected ${expectedNumber}`)
      if (info.signatureUnderDock) fail(where, 'signature is under the dock')
    }
    for (const h of info.hidden) fail(where, `text under the dock: ${h}`)
  }

  await Promise.all([0, 1, 2, 3].map(async () => {
    while (jobs.length) await jobs.shift()()
  }))

  const sheet = async (name, width, body) => {
    const page = await browser.newPage({ viewport: { width, height: 800 } })
    await page.setContent(`<style>body{margin:0;background:#777;display:flex;flex-wrap:wrap;gap:12px;padding:12px;align-items:flex-start}img{display:block}</style>${body}`)
    await page.evaluate(() => Promise.all([...document.images].map((i) => i.decode())))
    await page.screenshot({ path: join(out, name), fullPage: true })
    await page.close()
  }
  const images = (kind, width) => manifest.designs.map((d) => `<img width="${width}" src="${dataUrl(shots[d.id][kind])}">`).join('')
  await sheet('blind.png', 1904, images('blind', 934) + '<div style="width:100%"></div>' + images('blind', 360))
  manifest.designs.forEach((d, i) => writeFileSync(join(out, `blind-${i + 1}.png`), shots[d.id].blind))
  await sheet('desktop.png', 1904, images('desktop', 934))
  await sheet('mobile.png', 1960, images('mobile', 375))
} finally {
  await browser?.close()
  await new Promise((done) => (server ? server.httpServer.close(done) : done()))
  rmSync(dist, { recursive: true, force: true })
}

const unique = [...new Map(results.map((r) => [`${r.level}${r.where}${r.text}`, r])).values()].sort((a, b) => a.level.localeCompare(b.level) || a.where.localeCompare(b.where))
for (const r of unique) console.log(`${r.level}  ${r.where}: ${r.text}`)
const failures = unique.filter((r) => r.level === 'FAIL').length
console.log(`\n${setId}: ${failures ? `${failures} to fix` : 'all checks pass'}. Pictures: test-results/check/${setId}/blind.png, desktop.png, mobile.png`)
process.exit(failures ? 1 : 0)
