import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { basename, join, resolve } from 'node:path'
import { chromium } from '@playwright/test'

const folder = resolve(process.argv[2] || 'test-results/draft')
const files = existsSync(folder) ? readdirSync(folder).filter((f) => f.endsWith('.svg')).sort() : []

if (!files.length) {
  console.error('Usage: node tools/sketch.mjs [folder]')
  console.error(`No SVG files in ${folder}. Save each animal as its own file there, such as 01.svg, with a viewBox and no background.`)
  process.exit(2)
}

const browser = await chromium.launch()
try {
  const page = await browser.newPage({ viewport: { width: 1480, height: 900 } })
  const pictures = files.map((f) => ({ name: basename(f, '.svg'), src: `data:image/svg+xml;base64,${readFileSync(join(folder, f)).toString('base64')}` }))
  const broken = []

  for (const p of pictures) {
    await page.setContent(`<style>body{margin:0}div{width:960px;height:720px;display:grid;place-items:center;background:#e9e2d3}img{width:880px;height:660px;object-fit:contain}</style><div><img src="${p.src}"></div>`)
    const ok = await page.evaluate(() => document.images[0].decode().then(() => true, () => false))
    if (!ok) broken.push(`${p.name}.svg`)
    else await page.locator('div').screenshot({ path: join(folder, `${p.name}.png`) })
  }

  const good = pictures.filter((p) => !broken.includes(`${p.name}.svg`))
  const row = (p) => `<section><h2>${p.name}</h2><img class="big" src="${p.src}"><img class="mid black" src="${p.src}"><div><img class="small" src="${p.src}"><img class="small black" src="${p.src}"></div></section>`
  await page.setContent(`<style>
    body{margin:0;background:#e9e2d3;font:600 18px sans-serif}
    section{display:grid;grid-template-columns:40px 760px 440px 180px;align-items:center;gap:12px;padding:12px;border-bottom:2px solid #999}
    img{object-fit:contain;display:block}
    .big{width:760px;height:560px}.mid{width:360px;height:270px}.small{width:90px;height:68px;margin:20px}
    .black{filter:brightness(0)}
  </style>${good.map(row).join('')}`)
  await page.evaluate(() => Promise.all([...document.images].map((i) => i.decode())))
  if (good.length) await page.screenshot({ path: join(folder, 'sheet.png'), fullPage: true })

  for (const b of broken) console.log(`FAIL  ${b} does not open. Check the markup, and that the <svg> tag has xmlns="http://www.w3.org/2000/svg".`)
  if (good.length) console.log(`Look at ${join(folder, 'sheet.png')}: each animal large, as a black shape, and at 90 px.`)
  process.exitCode = broken.length ? 1 : 0
} finally {
  await browser.close()
}
