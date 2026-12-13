import { test, expect, type Page } from '@playwright/test'

/** Two weekdays of open times. The real calendar is never asked, and nothing is ever booked. */
async function mockCalendar(page: Page) {
  const sent: Record<string, unknown>[] = []
  await page.route('**/api/booking/**', async (route) => {
    const url = new URL(route.request().url())
    if (url.pathname.endsWith('/book')) {
      sent.push(route.request().postDataJSON())
      return route.fulfill({ json: { booked: true, reason: '' } })
    }
    const slots = ['2027-01-11', '2027-01-12', '2027-01-13', '2027-01-14', '2027-01-15', '2027-01-18', '2027-01-19'].flatMap((day) =>
      ['08:00', '08:30', '09:15', '10:00', '11:30', '12:15', '13:00', '14:00'].map((time) => `${day}T${time}:00.000Z`)
    )
    return route.fulfill({ json: { slots, error: false } })
  })
  return sent
}

for (const viewport of [
  { width: 390, height: 844 },
  { width: 1280, height: 800 },
]) {
  test(`books a call on /hej at ${viewport.width}px`, async ({ page }) => {
    await page.setViewportSize(viewport)
    const sent = await mockCalendar(page)
    await page.goto('/')
    await page.getByRole('link', { name: 'Get in touch' }).click()
    await expect(page).toHaveURL('/hej')
    const card = page.getByRole('region', { name: 'Book a call' })
    await card.getByText('30 min').click()
    await expect(page).toHaveURL('/hej/30mins')
    await card.getByRole('button', { name: 'Tue 12 Jan' }).click()
    await card.getByRole('button', { name: '10:15 to 10:45' }).click()
    await expect(card.getByLabel('Your email')).toBeInViewport()
    await card.getByLabel('Your email').fill('alex@example.com')
    await card.getByText('Another place').click()
    await card.getByLabel('The place').fill('Borgergade 10')
    await card.getByRole('button', { name: 'Confirm the meeting' }).click()
    await expect(card).toContainText("You're booked")
    await expect(card).toContainText('Tuesday 12 January, 10:15–10:45')
    expect(sent).toEqual([{ start: '2027-01-12T09:15:00.000Z', duration: 30, email: 'alex@example.com', note: '', location: 'Borgergade 10' }])
  })

  test(`moves through the slides on /hej, and the last one leads to the times, at ${viewport.width}px`, async ({ page }) => {
    await page.setViewportSize(viewport)
    await mockCalendar(page)
    await page.goto('/hej/60mins')
    const slides = page.getByRole('region', { name: 'The eight-slide version of Time To Build' })
    const next = slides.getByRole('button', { name: 'Next slide' })
    for (let press = 0; press < 3; press++) await next.click()
    await expect(slides.getByText('Slide 4 of 8')).toBeAttached()
    await expect(slides.getByAltText(/A product backlog/)).toBeInViewport({ ratio: 0.6 })
    // A swipe, once the glide is over.
    await page.waitForTimeout(700)
    const row = slides.getByRole('list')
    await row.hover()
    await page.mouse.wheel((await row.boundingBox())!.width, 0)
    await expect(slides.getByText('Slide 5 of 8')).toBeAttached()
    await slides.getByRole('button', { name: 'Go to slide 8' }).click()
    await expect(next).toBeDisabled()
    await slides.getByRole('button', { name: 'Book 15 minutes' }).click()
    await expect(page.getByRole('heading', { name: 'Pick a time.' })).toBeInViewport()
    await expect(page.getByRole('radio', { name: '15 min' })).toBeChecked()
    await expect(page).toHaveURL('/hej')
  })
}

test('shows the chosen time, clear of the header, after a tap on the last time of the day on a phone', async ({ page }) => {
  await mockCalendar(page)
  for (const viewport of [{ width: 390, height: 844 }, { width: 320, height: 568 }]) {
    await page.setViewportSize(viewport)
    await page.goto('/hej')
    await page.getByRole('list', { name: /^Open times/ }).getByRole('button').last().click()
    await page.waitForTimeout(800)
    const header = (await page.locator('.ln-header').boundingBox())!
    expect((await page.getByRole('button', { name: 'Other times' }).boundingBox())!.y).toBeGreaterThanOrEqual(header.y + header.height)
    await expect(page.getByRole('heading', { name: /^Monday 11 January/ })).toBeInViewport({ ratio: 1 })
    await expect(page.getByLabel('Your email')).toBeFocused()
  }
})

test('fits /hej on every width, with the way to the times always in view', async ({ page }) => {
  await mockCalendar(page)
  for (const width of [320, 390, 768, 1280]) {
    await page.setViewportSize({ width, height: 800 })
    await page.goto('/hej')
    await expect(page.getByRole('group', { name: 'Day' })).toBeVisible()
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), `at ${width}`).toBeLessThanOrEqual(0)
    await page.locator('#story').evaluate((story) => story.scrollIntoView({ behavior: 'instant' }))
    const cta = page.getByRole('link', { name: 'Pick a time' })
    await expect(cta, `at ${width}`).toBeInViewport({ ratio: 1 })
    await cta.click()
    await expect(page.getByRole('heading', { name: "Hi, I'm Michael." }), `at ${width}`).toBeInViewport()
  }
})
