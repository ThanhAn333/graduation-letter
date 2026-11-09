import { test, expect } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
import { invitation } from '../../src/config/invitation'

for (const width of [375, 1440]) {
  test(`accessible paper and stable memory interaction at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 })
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.goto('/')
    await page.evaluate(() => document.fonts.ready)
    const card = page.locator('.memory-piece').first()
    const gallery = page.locator('.memory-grid')
    await card.scrollIntoViewIfNeeded()
    const height = (await gallery.boundingBox())!.height
    await card.locator('button').click()
    await expect(card.locator('.memory-note')).toBeVisible()
    expect((await gallery.boundingBox())!.height).toBeCloseTo(height, 1)
    // Interrupt a paper turn repeatedly; semantic and visual state must agree.
    await card.locator('button').click({ clickCount: 3, delay: 40 })
    await expect(card.locator('button')).toHaveAttribute('aria-expanded', 'false')
    await expect(card.locator('.memory-note')).toBeHidden()
    await card.locator('button').click()
    // The official YouTube player's internal markup is owned by YouTube.
    const results = await new AxeBuilder({ page }).exclude('.music-player iframe').withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']).analyze()
    expect(results.violations.map(violation => ({ id: violation.id, nodes: violation.nodes.map(node => node.target) }))).toEqual([])
    const textSizes = await page.locator('.event-intro>p,.closing-letter').evaluateAll(elements => elements.map(el => parseFloat(getComputedStyle(el).fontSize)))
    expect(textSizes.every(size => size >= 16)).toBe(true)
  })
}

test('opening is operable immediately and reduced-motion changes settle an active envelope', async ({ page }) => {
  await page.goto('/')
  await page.keyboard.press('Tab')
  await expect(page.locator('.skip-link')).toBeFocused()
  await expect(page.locator('.skip-link')).toHaveCSS('opacity', '1')
  expect(await page.locator('.envelope-stage').evaluate(el => getComputedStyle(el.parentElement!).opacity)).toBe('1')
  const action = page.locator('.envelope-actions .primary-button')
  await page.locator('.envelope-object').focus()
  await page.keyboard.press('Enter')
  await expect(action).toBeFocused()
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await expect(page.locator('.envelope-stage')).toHaveClass(/open$/)
  await action.click()
  await expect(page.locator('#memories-title')).toBeFocused()
  await page.getByRole('button', { name: 'Xem lại từ đầu' }).click()
  await page.getByRole('button', { name: 'Bỏ qua mở đầu' }).click()
  await expect(page.locator('#memories-title')).toBeFocused()
})

test('animated Polaroid turns can be interrupted without moving the page', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 })
  await page.goto('/')
  const card = page.locator('.memory-piece').first()
  await card.scrollIntoViewIfNeeded()
  await expect(card).toHaveCSS('opacity', '1')
  const before = (await page.locator('.memory-grid').boundingBox())!.height
  await card.locator('button').click({ clickCount: 3, delay: 60 })
  await expect(card.locator('button')).toHaveAttribute('aria-expanded', 'true')
  await expect(card.locator('.memory-front')).toBeHidden()
  expect((await page.locator('.memory-grid').boundingBox())!.height).toBeCloseTo(before, 1)
  await card.locator('button').click()
  await expect(card.locator('.memory-note')).toBeHidden()
})

test('Vietnamese photo captions and broken photos retain their layout', async ({ page }) => {
  const caption = 'Những kỷ niệm cùng gia đình và bạn bè thân yêu'
  await page.route('**/src/config/invitation.ts*', route => route.fulfill({ contentType: 'application/javascript', body: `export const invitation = ${JSON.stringify({ ...invitation, photos: [{ src: '/test-memory.webp', alt: 'Ảnh kiểm thử', caption }] })};` }))
  let release: (() => void) | undefined
  const gate = new Promise<void>(resolve => { release = resolve })
  await page.route('**/test-memory.webp', async route => { await gate; await route.fulfill({ status: 404, body: '' }) })
  await page.setViewportSize({ width: 375, height: 812 })
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  await page.locator('.memory-piece').scrollIntoViewIfNeeded()
  const initial = (await page.locator('.memory-surface').boundingBox())!
  release!()
  await expect(page.locator('.memory-front .keepsake-art')).toBeVisible()
  const final = (await page.locator('.memory-surface').boundingBox())!
  expect(final.height).toBeCloseTo(initial.height, 1)
  expect(final.width).toBeCloseTo(initial.width, 1)
  expect(await page.locator('.has-photo .polaroid-caption').evaluate(el => getComputedStyle(el).fontFamily)).toContain('Be Vietnam Pro')
  await page.locator('.memory-toggle').click()
  await expect(page.locator('.memory-note')).toContainText(caption)
})

test('long guest names, narrow viewports, and landscape stay within the page', async ({ page }) => {
  for (const viewport of [{ width: 320, height: 812 }, { width: 812, height: 375 }]) {
    await page.setViewportSize(viewport)
    await page.goto('/?to=' + encodeURIComponent('Nguyễn Thị Minh Ánh '.repeat(5)))
    await page.evaluate(() => document.fonts.ready)
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
    const address = page.locator('.envelope-address')
    expect(await address.evaluate(el => el.scrollHeight <= el.parentElement!.clientHeight)).toBe(true)
    await page.locator('.envelope-actions .primary-button').click()
    await expect(page.locator('.envelope-stage')).toHaveClass(/open$/)
  }
})
