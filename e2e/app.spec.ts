import { test, expect } from '@playwright/test'

test.describe('Homepage', () => {
  test('shows the hero message', async ({ page }) => {
    await page.goto('/')

    await expect(page.getByRole('heading', { level: 1, name: 'From software factory to outcome factory.' })).toBeAttached()
    await expect(page.getByText(/Making it produce outcomes is a product problem/)).toBeAttached()
  })

  test('keeps Lovable out of the main scroll and opens it from the logo', async ({ page }) => {
    await page.goto('/')

    await expect(page.getByRole('heading', { name: 'Lovable at the enterprise' })).toHaveCount(0)

    const chip = page.getByRole('button', { name: /Lovable: read how it works/ }).first()
    await chip.scrollIntoViewIfNeeded()
    await chip.click()

    const dialog = page.getByRole('dialog', { name: 'Lovable at the enterprise' })
    await expect(dialog).toBeVisible()
    const logo = dialog.locator('img[src="/logos/lovable-logo.svg"]')
    expect(await logo.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0)

    await page.keyboard.press('Escape')
    await expect(dialog).toHaveCount(0)
  })

  test('keeps the Lovable independence line off the page itself (it lives in the Lovable pop-up)', async ({ page }) => {
    await page.goto('/')

    await expect(page.getByText(/independent consultancy\. We are not Lovable/)).toHaveCount(0)
  })
})
