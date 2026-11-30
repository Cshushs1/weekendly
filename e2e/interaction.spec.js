import { test, expect } from '@playwright/test'

async function openPlanner(page) {
  await page.goto('/')
  await page.getByRole('button', {
    name: /Plan My Weekend/i
  }).click()
}

test('user can enter the weekend planner', async ({ page }) => {
  await openPlanner(page)

  await expect(
    page.getByRole('button', { name: /View Plan/i }).first()
  ).toBeVisible()
})

test('planner displays multiple activity recommendations', async ({ page }) => {
  await openPlanner(page)

  const cards = page.getByRole('button', {
    name: /View Plan/i
  })

  await expect(cards.nth(1)).toBeVisible()
})

test('recommended activities provide save controls', async ({ page }) => {
  await openPlanner(page)

  await expect(
    page.getByRole('button', {
      name: 'Save M+ Art & Coffee Afternoon',
      exact: true
    })
  ).toBeVisible()
})

test('user can save a recommended activity', async ({ page }) => {
  await openPlanner(page)

  const saveButton = page.getByRole('button', {
    name: 'Save M+ Art & Coffee Afternoon',
    exact: true
  })

  await expect(saveButton).toBeVisible()
  await saveButton.click()
  await expect(saveButton).toHaveCount(0)
})

test('planning interaction does not cause runtime errors', async ({ page }) => {
  const errors = []

  page.on('pageerror', error => {
    errors.push(error.message)
  })

  await openPlanner(page)

  await expect(
    page.getByRole('button', { name: /View Plan/i }).first()
  ).toBeVisible()

  expect(errors).toEqual([])
})

test('saved activity persists after page reload', async ({ page }) => {
  await openPlanner(page)

  const saveButton = page.getByRole('button', {
    name: 'Save M+ Art & Coffee Afternoon',
    exact: true
  })

  await expect(saveButton).toBeVisible()
  await saveButton.click()

  const removeButton = page.getByRole('button', {
    name: /Unsave.*M\+ Art & Coffee Afternoon/i
  })

  await expect(removeButton).toBeVisible()

  await expect.poll(() => page.evaluate(() =>
    JSON.parse(localStorage.getItem('weekendly-saved') || '[]')
  )).toContain(1)

  await openPlanner(page)

  await expect(removeButton).toBeVisible()
})

test('user can remove a saved activity', async ({ page }) => {
  await openPlanner(page)

  const saveButton = page.getByRole('button', {
    name: 'Save M+ Art & Coffee Afternoon',
    exact: true
  })

  await saveButton.click()

  const removeButton = page.getByRole('button', {
    name: /Unsave.*M\+ Art & Coffee Afternoon/i
  })

  await expect(removeButton).toBeVisible()
  await removeButton.click()

  await expect(saveButton).toBeVisible()

  await expect.poll(() => page.evaluate(() =>
    JSON.parse(localStorage.getItem('weekendly-saved') || '[]')
  )).not.toContain(1)
})
