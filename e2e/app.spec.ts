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

  test('gives the writing the full width on a narrow screen, with the red line on the edge', async ({ page }) => {
    await page.route('**/api/booking/**', (route) => route.fulfill({ json: { slots: [], error: false } }))
    for (const path of ['/', '/hej']) {
      for (const [width, line] of [[320, 0], [390, 0], [767, 0], [1280, 153]]) {
        await page.setViewportSize({ width, height: 800 })
        await page.goto(path)
        const sheet = page.locator('.ln-margin')
        expect((await sheet.boundingBox())!.x, `${path} at ${width}`).toBeCloseTo(line, 0)
        // The header and the writing start at the same place, right of the line.
        const logo = (await page.locator('.ln-logo').boundingBox())!.x
        const writing = (await page.locator('.ln-footer').boundingBox())!
        expect(writing.x, `${path} at ${width}`).toBeCloseTo(logo, 0)
        if (line === 0) {
          expect(writing.x).toBeCloseTo(18, 0)
          expect(width - writing.x - writing.width).toBeCloseTo(16, 0)
        }
      }
    }
  })

  test('puts the picture away when a section opens on a phone, and the text takes its place', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 })
    await page.goto('/')
    // Measure the tap alone: no gliding scroll, and no text that moves because its font just arrived.
    await page.addStyleTag({ content: 'html { scroll-behavior: auto !important; }' })
    await page.waitForLoadState('networkidle')
    await page.evaluate(() => document.fonts.ready)

    for (const id of ['why', 'problem', 'approach', 'impact']) {
      const section = page.locator(`#${id}`)
      const toggle = section.getByTestId('story-toggle')
      const picture = section.locator('.ln-split figure')
      await toggle.scrollIntoViewIfNeeded()
      await expect(picture).toBeVisible()
      const before = (await toggle.boundingBox())!
      await toggle.click()
      await expect(picture).toHaveCount(0)
      // The button stays under the finger, and the detail starts right below it.
      const after = (await toggle.boundingBox())!
      expect(Math.abs(after.y - before.y)).toBeLessThanOrEqual(1)
      const panel = (await section.locator('.ln-panel').boundingBox())!
      expect(panel.y - (after.y + after.height)).toBeLessThan(100)
      await toggle.click()
      await expect(picture).toBeVisible()
    }
  })

  test('keeps the picture exactly when it stands beside the text', async ({ page }) => {
    for (const [width, kept] of [[1024, 0], [1040, 1]]) {
      await page.setViewportSize({ width, height: 800 })
      await page.goto('/')
      const section = page.locator('#why')
      const text = (await section.locator('.ln-split__wide').boundingBox())!
      const picture = (await section.locator('.ln-split figure').boundingBox())!
      expect(picture.x > text.x + text.width ? 1 : 0).toBe(kept)
      await section.getByTestId('story-toggle').click()
      await expect(section.locator('.ln-panel')).toBeVisible()
      await expect(section.locator('.ln-split figure')).toHaveCount(kept)
    }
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

test('keeps the logo and "Get in touch" on one row on a phone', async ({ page }) => {
  for (const width of [360, 390, 430]) {
    await page.setViewportSize({ width, height: 800 })
    await page.goto('/')
    const logo = (await page.getByRole('link', { name: 'Time To Build' }).boundingBox())!
    const button = (await page.getByRole('link', { name: 'Get in touch' }).boundingBox())!
    expect(logo.x + logo.width, `at ${width}`).toBeLessThan(button.x)
    expect(Math.abs(logo.y + logo.height / 2 - (button.y + button.height / 2)), `at ${width}`).toBeLessThan(3)
  }
})

// Michael, 12 Dec 2026: the way to get in touch follows the reader, and what the client gains stands out.
const button = (page: Page) => page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'Get in touch' })

test('keeps "Get in touch" in view all the way down, and sections stop clear of the header', async ({ page }) => {
  for (const width of [320, 390, 480, 520, 768, 1016, 1100, 1280]) {
    await page.setViewportSize({ width, height: 800 })
    await page.goto('/')
    const header = page.locator('.ln-header')
    for (const id of ['why', 'problem', 'approach', 'impact', 'contact']) {
      await page.evaluate((id) => document.getElementById(id)!.scrollIntoView({ behavior: 'instant' }), id)
      await expect(button(page), `${id} at ${width}`).toBeInViewport({ ratio: 1 })
      const bar = (await header.boundingBox())!
      expect(bar.height, `one row at ${width}`).toBeLessThan(85)
      // The first words, and not the section's edge: the thin line above a section stops behind the header.
      expect((await page.locator(`#${id} :is(.ln-label, h2)`).first().boundingBox())!.y, `${id} at ${width}`).toBeGreaterThanOrEqual(bar.y + bar.height + 8)
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0)
  }
})

test('gives what the client gains the biggest headline after the first, on its own band', async ({ page }) => {
  for (const width of [390, 1280]) {
    await page.setViewportSize({ width, height: 800 })
    await page.goto('/')
    const size = (selector: string) => page.locator(selector).first().evaluate((el) => parseFloat(getComputedStyle(el).fontSize))
    const gain = await size('#impact h2')
    expect(gain).toBeLessThan(await size('h1'))
    for (const id of ['why', 'problem', 'approach', 'contact']) expect(gain, `${id} at ${width}`).toBeGreaterThan(await size(`#${id} h2`))
  }
  await expect(page.locator('.ln-band')).toHaveCount(1)
})

test('has the podcast in a box on a phone that hides nothing, closes for good and comes back, and nowhere on a wide screen', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/')
  const box = page.getByTestId('podcast')
  await expect(box).toBeVisible()

  await page.evaluate(() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'instant' }))
  const footer = await page.locator('.ln-footer').boundingBox()
  expect(footer!.y + footer!.height).toBeLessThan((await box.boundingBox())!.y)

  await page.getByRole('button', { name: 'Close the podcast' }).click()
  await page.reload()
  await expect(box).toHaveCount(0)
  await page.getByRole('button', { name: 'Listen to this page as a podcast' }).click()
  await expect(box).toBeVisible()

  await page.setViewportSize({ width: 768, height: 1024 })
  await expect(box).toHaveCount(0)
  await expect(page.locator('audio')).toHaveCount(0)
})

test('saves the podcast as a link to a page that only plays it', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 })
  await page.addInitScript(() => Object.defineProperty(navigator, 'share', { value: async (data: ShareData) => void Object.assign(window, { shared: data }) }))
  await page.goto('/')
  await page.getByRole('button', { name: 'Save the podcast for later' }).click()
  const url = await page.evaluate(() => (window as unknown as { shared: ShareData }).shared.url!)
  expect(url).toBe('https://www.timetobuild.ai/listen')

  for (const width of [320, 1280]) {
    await page.setViewportSize({ width, height: 800 })
    await page.goto(new URL(url).pathname)
    await expect(page.getByRole('button', { name: /^Listen: Time To Build/ })).toBeVisible()
    expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0)
  }
})

test('has Save top left and play under the thumb, in the same spot once it plays, with the x clear of it', async ({ page }) => {
  await page.route(/\.mp3/, (route) => route.abort()) // no sound in a test
  for (const width of [320, 390]) {
    await page.setViewportSize({ width, height: 844 })
    await page.goto('/')
    const place = async (id: string) => (await page.getByTestId(id).boundingBox())!
    const [box, save, play, x] = [await place('podcast'), await place('podcast-save'), await place('podcast-toggle'), await place('podcast-close')]
    expect(save.x - box.x).toBeLessThan(16)
    expect(save.y - box.y).toBeLessThan(16)
    expect(box.x + box.width - (play.x + play.width)).toBeLessThan(16)
    expect(box.y + box.height - (play.y + play.height)).toBeLessThan(16)
    expect(play.y - (x.y + x.height)).toBeGreaterThanOrEqual(12)

    await page.getByTestId('podcast-toggle').click()
    await expect(page.getByTestId('podcast-time')).toBeVisible()
    expect(await place('podcast-toggle')).toEqual(play)
  }
})

test('starts every main part under a pale line, and draws no other line on the paper', async ({ page }) => {
  await page.goto('/')
  const line = (id: string) => page.locator(`#${id}`).evaluate((el) => parseFloat(getComputedStyle(el).borderTopWidth))
  for (const id of ['why', 'problem', 'approach', 'about', 'partners', 'contact']) expect(await line(id), id).toBe(1)
  for (const id of ['hero', 'impact']) expect(await line(id), id).toBe(0)

  // Nothing inside a part, also when everything is open: no line between the companies in the CV. Frames, drawings, buttons and links don't count.
  for (const toggle of await page.getByTestId('story-toggle').all()) await toggle.click()
  const lines = await page.evaluate(() => [...document.querySelectorAll<HTMLElement>('main *, .ln-margin *')]
    .filter((el) => !el.closest('.ln-header, .ln-figure, .ln-sheet, .ln-listen, svg, a, button, [data-testid="factory-flow"]'))
    .filter((el) => { const s = getComputedStyle(el); return (parseFloat(s.borderTopWidth) > 0) !== (parseFloat(s.borderLeftWidth) > 0) || (parseFloat(s.borderBottomWidth) > 0) !== (parseFloat(s.borderLeftWidth) > 0) })
    .map((el) => `${el.id || el.dataset.testid || el.className} ${getComputedStyle(el).borderTopColor}`))
  const pale = 'rgba(60, 110, 70, 0.4)'
  expect(lines).toEqual([`hero-quote ${pale}`, `why ${pale}`, `problem ${pale}`, `approach ${pale}`, `about ${pale}`, `partners ${pale}`, `contact ${pale}`])

  // A link to a section leaves the line behind the header, and the writing just clear of it.
  await page.goto('/')
  await page.getByRole('link', { name: 'The problem' }).click()
  const header = (await page.locator('.ln-header').boundingBox())!
  const under = async (selector: string) => (await page.locator(selector).first().boundingBox())!.y - (header.y + header.height)
  await expect.poll(() => under('#problem')).toBeLessThan(0)
  await expect.poll(async () => Math.round(await under('#problem .ln-label'))).toBeLessThan(40)
  expect(await under('#problem .ln-label')).toBeGreaterThan(0)
})
