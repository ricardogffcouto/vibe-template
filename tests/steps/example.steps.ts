import { createBdd } from 'playwright-bdd'
import { test, expect } from '@playwright/test'

const { Given, Then } = createBdd()

Given('I am on the "/" page', async ({ page }) => {
  await page.goto('/')
})

Then('I should see the text "{string}"', async ({ page }, text: string) => {
  await expect(page.getByText(text)).toBeVisible()
})
