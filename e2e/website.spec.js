import { test, expect } from '@playwright/test'

test('website loads successfully', async ({ page }) => {
  const response = await page.goto('/')
  expect(response.status()).toBe(200)
  await expect(page.locator('body')).toBeVisible()
})

test('React application renders content', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('#root')).not.toBeEmpty()
})

test('website renders without runtime errors', async ({ page }) => {
  const errors = []

  page.on('pageerror', error => {
    errors.push(error.message)
  })

  await page.goto('/')
  await expect(page.locator('#root')).not.toBeEmpty()

  expect(errors).toEqual([])
})

test('website renders on mobile devices', async ({ page }) => {
  await page.setViewportSize({
    width: 390,
    height: 844
  })

  await page.goto('/')
  await expect(page.locator('#root')).not.toBeEmpty()
})
