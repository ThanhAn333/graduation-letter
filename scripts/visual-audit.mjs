import { chromium } from '@playwright/test'
import { mkdir, writeFile } from 'node:fs/promises'

const stage = process.argv[2] || 'after'
const output = `artifacts/audit-${stage}`
await mkdir(output, { recursive: true })
const browser = await chromium.launch({ channel: 'chrome', headless: true })
const results = []
for (const width of [375, 1440]) {
  const page = await browser.newPage({ viewport: { width, height: width === 375 ? 812 : 960 } })
  const errors = []
  page.on('pageerror', error => errors.push(error.message))
  await page.addInitScript(() => {
    window.auditShifts = []
    new PerformanceObserver(list => list.getEntries().forEach(entry => {
      if (!entry.hadRecentInput) window.auditShifts.push(entry.value)
    })).observe({ type: 'layout-shift', buffered: true })
  })
  await page.goto('http://127.0.0.1:5173/')
  await page.evaluate(() => document.fonts.ready)
  await page.waitForTimeout(1500)
  await page.screenshot({ path: `${output}/opening-${width}.png` })
  await page.locator('.envelope-actions .primary-button').click()
  for (const [index, delay] of [350, 500, 700, 650].entries()) {
    await page.waitForTimeout(delay)
    await page.screenshot({ path: `${output}/envelope-${width}-${index}.png` })
  }
  await page.locator('#memories').scrollIntoViewIfNeeded()
  await page.waitForTimeout(1100)
  await page.screenshot({ path: `${output}/memories-${width}.png` })
  await page.locator('.memory-toggle').first().click()
  await page.waitForTimeout(600)
  await page.screenshot({ path: `${output}/memory-expanded-${width}.png` })
  for (const id of ['celebration', 'with-love']) {
    await page.locator(`#${id}`).scrollIntoViewIfNeeded()
    await page.waitForTimeout(1100)
    await page.screenshot({ path: `${output}/${id}-${width}.png` })
  }
  results.push(await page.evaluate(({ width, errors }) => ({
    width, errors, overflow: document.documentElement.scrollWidth > innerWidth,
    cls: window.auditShifts.reduce((sum, value) => sum + value, 0),
    smallText: [...document.querySelectorAll('a,button,p,small,.eyebrow')].filter(el => el.getBoundingClientRect().width && parseFloat(getComputedStyle(el).fontSize) < 11).map(el => ({ text: el.textContent.slice(0, 70), size: getComputedStyle(el).fontSize })),
  }), { width, errors }))
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.screenshot({ path: `${output}/full-${width}.png`, fullPage: true })
  await page.close()
}
await browser.close()
await writeFile(`${output}/metrics.json`, JSON.stringify(results, null, 2))
console.log(JSON.stringify(results, null, 2))
