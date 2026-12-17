// End-to-end tests (Playwright style) for the containerized todo app.
const { test, expect } = require('@playwright/test')
test('front page can be opened', async ({ page }) => {
  await page.goto('http://localhost:8080')
  await expect(page.getByText('Todos')).toBeVisible()
})
test('a todo can be added', async ({ page }) => {
  await page.goto('http://localhost:8080')
  await page.getByRole('textbox').fill('E2E todo')
  await page.getByRole('button', { name: 'add' }).click()
  await expect(page.getByText('E2E todo')).toBeVisible()
})
