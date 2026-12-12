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
  test(`books a call without leaving the page at ${viewport.width}px`, async ({ page }) => {
    await page.setViewportSize(viewport)
    const sent = await mockCalendar(page)
    await page.goto('/')
    await page.getByRole('button', { name: 'Get in touch' }).click()
    const dialog = page.getByRole('dialog', { name: 'Book a call with me' })
    await dialog.getByText('30 min').click()
    await dialog.getByRole('button', { name: 'Tue 12 Jan' }).click()
    await dialog.getByRole('button', { name: '10:15 to 10:45' }).click()
    await dialog.getByLabel('Your email').fill('alex@example.com')
    await dialog.getByText('Another place').click()
    await dialog.getByLabel('The place').fill('Borgergade 10')
    await dialog.getByRole('button', { name: 'Confirm the meeting' }).click()
    await expect(page.getByRole('dialog', { name: "You're booked" })).toContainText('Tuesday 12 January, 10:15–10:45')
    expect(sent).toEqual([{ start: '2027-01-12T09:15:00.000Z', duration: 30, email: 'alex@example.com', note: '', location: 'Borgergade 10' }])
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(viewport.width)
    await page.getByRole('button', { name: 'Done' }).click()
    await expect(page.getByRole('dialog')).toHaveCount(0)
  })
}
