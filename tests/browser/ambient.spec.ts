import { test, expect } from '@playwright/test'

for (const width of [375, 1440]) {
  test(`bubbles animate, pause, and respect reduced motion at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 })
    await page.goto('/')
    const bubbles = page.locator('.ambient-bubble:visible')
    expect(await bubbles.count()).toBe(width === 375 ? 6 : 10)
    const first = bubbles.first()
    const before = await first.evaluate(el => getComputedStyle(el).transform)
    await expect.poll(() => first.evaluate(el => getComputedStyle(el).transform)).not.toBe(before)
    await page.getByRole('button', { name: 'Tạm dừng hiệu ứng nền' }).click()
    await expect(page.locator('.experience')).toHaveAttribute('data-ambient-paused', 'true')
    await expect(first).toHaveCSS('animation-play-state', 'paused')
    const frozen = await first.evaluate(el => getComputedStyle(el).transform)
    await page.waitForTimeout(150)
    expect(await first.evaluate(el => getComputedStyle(el).transform)).toBe(frozen)
    await page.getByRole('button', { name: 'Tiếp tục hiệu ứng nền' }).click()
    await expect(first).toHaveCSS('animation-play-state', 'running')
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
    await page.screenshot({ path: `artifacts/animated-background-${width}.png` })
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await expect(page.locator('.bubble-field')).toBeHidden()
    await expect(page.locator('.ambient-control')).toBeHidden()
    await expect(page.locator('.envelope-float')).toHaveCSS('animation-name', 'none')
  })
}

test('mouse tilt is decorative and resets when leaving a Polaroid', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 960 })
  await page.goto('/')
  const card = page.locator('.memory-piece').first()
  await card.scrollIntoViewIfNeeded()
  await expect(card).toHaveCSS('opacity', '1')
  const button = card.locator('.memory-toggle')
  const bounds = (await button.boundingBox())!
  // The paper is rotated: use its interior, not a corner of the axis-aligned bounds.
  await page.mouse.move(bounds.x + bounds.width * .25, bounds.y + bounds.height * .5)
  await expect.poll(() => button.evaluate(el => el.style.getPropertyValue('--tilt-y'))).not.toBe('')
  await page.mouse.move(1400, 30)
  await expect.poll(() => button.evaluate(el => el.style.getPropertyValue('--tilt-y'))).toBe('0deg')
})
