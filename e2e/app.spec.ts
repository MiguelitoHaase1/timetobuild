import { test, expect } from '@playwright/test'

test.describe('Homepage', () => {
  test('shows the hero message', async ({ page }) => {
    await page.goto('/')

    await expect(page.getByRole('heading', { level: 1, name: 'How is your AI?' })).toBeAttached()
    await expect(page.getByText('AI enablement of your workforce is not an IT project.')).toBeAttached()
  })

  test('renders the official Lovable logo in the Lovable section', async ({ page }) => {
    await page.goto('/')

    const section = page.locator('#lovable')
    await section.scrollIntoViewIfNeeded()
    await expect(section.getByRole('heading', { name: 'Lovable at the enterprise' })).toBeVisible()

    const logo = section.locator('img[src="/logos/lovable-logo.svg"]')
    await expect(logo).toBeVisible()
    expect(await logo.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0)
  })

  test('says Time To Build is independent of Lovable', async ({ page }) => {
    await page.goto('/')

    await expect(page.getByText(/independent consultancy\. We are not Lovable/)).toBeAttached()
  })
})
