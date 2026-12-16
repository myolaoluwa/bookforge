import { expect, test } from '@playwright/test'

test('service inquiries ask for the right details', async ({ page }) => {
  await page.goto('/services')
  await page.getByRole('link', {name:'Children’s book illustration'}).click()
  await expect(page.locator('form h2')).toHaveText('Children’s book illustration')
  await expect(page.getByText(/What age are you writing for/)).toBeVisible()
  await expect(page.getByRole('textbox', {name:'What would you like help with?'})).toBeEditable()
  await page.goto('/contact?service=paperback-formatting')
  await expect(page.getByText(/printer and page size/)).toBeVisible()
  await page.goto('/contact?service=unknown')
  await expect(page.locator('form h2')).toHaveText('My book project')
})
