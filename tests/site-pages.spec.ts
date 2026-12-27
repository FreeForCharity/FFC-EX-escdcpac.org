import { test, expect } from '@playwright/test'
import { navLinks } from '../src/data/committee'

/** This site's own pages, on a desktop and a phone. */

const pages = ['/', ...navLinks.map(({ path }) => path)]

for (const path of pages) {
  test(`${path} loads, has one main heading and fits the screen`, async ({ page }) => {
    const response = await page.goto(path)
    expect(response?.status()).toBe(200)
    await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1)

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth
    )
    expect(overflow).toBeLessThanOrEqual(0)
  })
}

test('the menu reaches every page', async ({ page }) => {
  for (const { label, path } of navLinks) {
    await page.goto('/')
    // Let the cookie banner go first, since it covers the page.
    const decline = page.getByRole('button', { name: 'Decline All' })
    if (await decline.isVisible().catch(() => false)) await decline.click()

    const menu = page.getByRole('button', { name: 'Menu', exact: true })
    if (await menu.isVisible()) {
      await menu.click()
      await expect(page.getByRole('button', { name: 'Close', exact: true })).toHaveAttribute(
        'aria-expanded',
        'true'
      )
    }

    await page
      .getByRole('banner')
      .getByRole('link', { name: label, exact: true })
      .filter({ visible: true })
      .click()
    await expect(page).toHaveURL(new RegExp(`${path}/?$`))
  }
})
