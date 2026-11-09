import { test, expect } from '@playwright/test'

for (const width of [375, 1440]) {
  test(`personal invitation and automatic music request at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 960 })
    await page.emulateMedia({ reducedMotion: 'reduce' })
    // Check the autoplay request and controls without assuming browser permission.
    await page.route('https://www.youtube.com/embed/**', route => route.fulfill({ contentType: 'text/html', body: '<p>Official player fixture</p>' }))
    await page.goto('/')
    await page.evaluate(() => document.fonts.ready)
    await expect(page.locator('.graduate-name')).toHaveText('Ngô Thị Mỹ Duyên')
    await expect(page.locator('.university')).toContainText('(HUTECH)')
    await expect(page.locator('.venue')).toContainText('475A Điện Biên Phủ, phường Thạnh Mỹ Tây')
    const map = page.getByRole('link', { name: 'Xem bản đồ' })
    await expect(map).toHaveAttribute('href', /maps\/dir\/\?api=1&destination=HUTECH%20475A/)
    await page.locator('.invitation-card').scrollIntoViewIfNeeded()
    await page.screenshot({ path: `artifacts/personalized-event-${width}.png` })
    const frame = page.locator('.music-player iframe')
    await expect(frame).toHaveAttribute('src', /embed\/R3trO4a49go\?autoplay=1/)
    const box = await frame.boundingBox()
    expect(box?.width).toBeGreaterThanOrEqual(200)
    expect(box?.height).toBeGreaterThanOrEqual(200)
    await expect(page.getByRole('link', { name: /Nghe trên YouTube/ })).toHaveAttribute('href', 'https://www.youtube.com/watch?v=R3trO4a49go')
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
    await page.screenshot({ path: `artifacts/personalized-music-${width}.png` })
    await page.getByRole('button', { name: 'Đóng trình phát nhạc' }).press('Escape')
    await expect(frame).toHaveCount(0)
    await page.getByRole('button', { name: 'Mở nhạc Thức Giấc — Da LAB' }).click()
    await expect(frame).toBeVisible()
  })
}
