import { test, expect } from '@playwright/test'

test.describe('Homepage', () => {
  test('shows the hero message', async ({ page }) => {
    await page.goto('/')

    await expect(page.getByRole('heading', { level: 1, name: 'From software factory to outcome factory.' })).toBeAttached()
    await expect(page.getByText(/Making it produce business outcomes is the unsolved one/)).toBeAttached()
    await expect(page.getByText(/nobody knows their customers better|Forward-deployed/)).toHaveCount(0)
  })

  test('shows the software factory drawing without sideways scroll on a phone', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 800 })
    await page.goto('/')

    await page.getByRole('button', { name: 'What is a software factory?' }).click()
    const figure = page.getByRole('figure', { name: /^The software factory: six stations/ })
    await expect(figure.getByTestId('factory-station')).toHaveCount(6)
    await expect(figure.getByTestId('factory-gate')).toHaveCount(3)
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
    expect(overflow).toBeLessThanOrEqual(0)
  })

  test('lists Antigravity and GitHub Copilot in the Why now tools row', async ({ page }) => {
    await page.goto('/')

    await page.getByRole('button', { name: 'What is a software factory?' }).click()
    const row = page.getByRole('list', { name: 'The AI tools software factories are built on' })
    await expect(row.getByRole('link', { name: /Antigravity/ })).toHaveAttribute('href', 'https://antigravity.google/')
    await expect(row.getByRole('link', { name: /GitHub Copilot/ })).toHaveAttribute('href', 'https://github.com/features/copilot')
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

    await expect(page.getByText(/I am not Lovable/)).toHaveCount(0)
  })
})
