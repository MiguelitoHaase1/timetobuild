import { test, expect } from '@playwright/test'

test.describe('Homepage', () => {
  test('shows the hero message', async ({ page }) => {
    await page.goto('/')

    await expect(page.getByRole('heading', { level: 1, name: 'From software factory to outcome factory.' })).toBeAttached()
    await expect(page.getByText(/Producing business outcomes is not\./)).toBeAttached()
    await expect(page.getByText(/nobody knows their customers better|Forward-deployed/)).toHaveCount(0)
  })

  test('shows the software factory drawing without sideways scroll on a phone', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 800 })
    await page.goto('/')

    await page.getByRole('button', { name: 'What is a software factory?' }).click()
    const figure = page.getByRole('figure', { name: /^The software factory: six stations/ })
    await expect(figure.getByTestId('factory-station')).toHaveCount(6)
    await expect(figure.getByTestId('factory-zone')).toHaveCount(3)
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
    expect(overflow).toBeLessThanOrEqual(0)
  })

  test('opens the eight slides in place on the first screen, and Escape hands focus back', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 })
    await page.goto('/')

    const toggle = page.getByRole('button', { name: 'Or swipe it in eight slides' })
    await toggle.click()
    const deck = page.locator('#hero').getByRole('region', { name: 'Slides' })
    await expect(deck).toBeInViewport()
    await expect(deck).toBeFocused()
    await page.keyboard.press('ArrowRight')
    await expect(page.getByTestId('slide-position')).toHaveText('Slide 2 of 8')
    await page.keyboard.press('Escape')
    await expect(deck).toHaveCount(0)
    await expect(toggle).toBeFocused()
  })

  test('tells the problem as one picture, with no sideways scroll on a small phone', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 740 })
    await page.goto('/')

    const flow = page.getByTestId('factory-flow')
    await flow.scrollIntoViewIfNeeded()
    await expect(flow.getByRole('listitem')).toHaveCount(6)
    // Stacked on a phone: fed, then the factory, then the costs.
    const tops = await Promise.all(['flow-fed', 'flow-factory', 'flow-costs'].map(async (id) => (await page.getByTestId(id).boundingBox())!.y))
    expect(tops[0]).toBeLessThan(tops[1])
    expect(tops[1]).toBeLessThan(tops[2])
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

    // The tools row sits behind the "Why now" button.
    await page.getByRole('button', { name: 'What is a software factory?' }).click()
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
