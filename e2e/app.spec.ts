import { test, expect, type Page } from '@playwright/test'

/** The story sections cut off what sticks out, so the page never gets wider. Look at the text, buttons and pictures themselves. */
const cutOff = (page: Page) =>
  page.evaluate(() =>
    Array.from(document.querySelectorAll('#why, #problem, #approach, #impact'))
      .flatMap((section) => Array.from(section.querySelectorAll('h2, h3, p, button, a, li, dt, dd, img')))
      .filter((element) => {
        const box = element.getBoundingClientRect()
        return box.width > 0 && (box.right > window.innerWidth + 1 || box.left < -1)
      })
      .map((element) => `${element.tagName}: ${element.textContent?.slice(0, 40)}`)
  )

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

  test('tells the problem as one picture, with no sideways scroll on a small phone', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 740 })
    await page.goto('/')

    await page.getByRole('button', { name: 'Explore the problem' }).click()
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

  test('folds a section up from its far end and goes back to its headline', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 })
    await page.goto('/')

    const toggle = page.locator('#approach').getByTestId('story-toggle')
    await toggle.click()
    await expect(page.getByTestId('approach-deliverable')).toHaveCount(3)
    await page.locator('#approach').getByTestId('story-close').click()
    await expect(page.getByTestId('approach-deliverable')).toHaveCount(0)
    await expect(toggle).toBeFocused()
    await expect(page.getByTestId('approach-statement')).toBeInViewport()
  })

  test('fits a small phone with all four sections open', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 740 })
    await page.goto('/')

    for (const toggle of await page.getByTestId('story-toggle').all()) await toggle.click()
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
    expect(overflow).toBeLessThanOrEqual(0)
    expect(await cutOff(page)).toEqual([])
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

test.describe('Links in the Lovable pop-up', () => {
  test('stay readable on the dark panel, and the button keeps its text colour when pointed at', async ({ page }) => {
    await page.goto('/')
    await page.getByRole('button', { name: 'What is a software factory?' }).click()
    await page.getByRole('button', { name: /Lovable: read how it works/ }).first().click()
    const dialog = page.getByRole('dialog', { name: 'Lovable at the enterprise' })
    const colour = (element: Element) => getComputedStyle(element).color

    const source = dialog.locator('p', { hasText: 'Sources:' }).getByRole('link').first()
    expect(await source.evaluate(colour)).not.toBe('rgb(27, 40, 64)')

    const button = dialog.locator('a.btn-primary')
    const before = await button.evaluate(colour)
    await button.hover()
    expect(await button.evaluate(colour)).toBe(before)
  })
})

test('keeps the face on each closed video in its corner, clear of the play button', async ({ page }) => {
  for (const width of [320, 390, 1280]) {
    await page.setViewportSize({ width, height: 844 })
    await page.goto('/')
    for (const id of ['hero', 'problem', 'approach', 'impact']) {
      const face = (await page.getByTestId(`${id}-video-face`).boundingBox())!
      const bar = (await page.getByTestId(`${id}-video-cue`).getByText('Play', { exact: true }).boundingBox())!
      const frame = (await page.getByTestId(`${id}-video-cue`).boundingBox())!
      expect(face.width, `${id} at ${width}`).toBeLessThan(frame.width * 0.3)
      expect(face.y + face.height).toBeLessThan(bar.y)
    }
  }
})

test('keeps the logo and "Get in touch" on one row on a phone', async ({ page }) => {
  for (const width of [360, 390, 430]) {
    await page.setViewportSize({ width, height: 800 })
    await page.goto('/')
    const logo = (await page.getByRole('link', { name: 'Time To Build' }).boundingBox())!
    const button = (await page.getByRole('button', { name: 'Get in touch' }).boundingBox())!
    expect(logo.x + logo.width, `at ${width}`).toBeLessThan(button.x)
    expect(Math.abs(logo.y + logo.height / 2 - (button.y + button.height / 2)), `at ${width}`).toBeLessThan(3)
  }
})
