import { test, expect } from '@playwright/test'

async function startPlan(page) {
  await page.goto('/')

  await page.getByRole('button', {
    name: /Plan My Weekend/i
  }).click()

  await page.getByRole('button', {
    name: /View Plan/i
  }).first().click()

  await page.getByRole('button', {
    name: /Start This Plan/i
  }).click()
}

async function generateGuide(page) {
  await startPlan(page)

  await page.getByRole('button', {
    name: /ACTIVE PLAN/i
  }).click()

  await page.getByRole('button', {
    name: /Check In/i
  }).first().click()

  await page.getByRole('button', {
    name: /Worth it/i
  }).click()

  await page.getByRole('button', {
    name: /Generate My Weekend Guide/i
  }).click()
}

test('user can start a weekend plan', async ({ page }) => {
  await startPlan(page)

  await expect(page.getByRole('button', {
    name: /ACTIVE PLAN/i
  })).toBeVisible()
})

test('user can check in and access review controls', async ({ page }) => {
  await startPlan(page)

  await page.getByRole('button', {
    name: /ACTIVE PLAN/i
  }).click()

  await page.getByRole('button', {
    name: /Check In/i
  }).first().click()

  await expect(page.getByRole('button', {
    name: /Worth it/i
  })).toBeVisible()

  await expect(page.getByRole('button', {
    name: /Generate My Weekend Guide/i
  })).toBeVisible()
})

test('user can generate a weekend guide', async ({ page }) => {
  await generateGuide(page)

  await expect.poll(async () => {
    return page.evaluate(() =>
      JSON.parse(localStorage.getItem('weekendly-guide'))
    )
  }).toMatchObject({
    rating: 5,
    note: expect.stringContaining('Worth it')
  })
})

test('weekend guide persists after page reload', async ({ page }) => {
  await generateGuide(page)

  await expect.poll(async () => {
    return page.evaluate(() =>
      JSON.parse(localStorage.getItem('weekendly-guide'))
    )
  }).not.toBeNull()

  const before = await page.evaluate(() =>
    JSON.parse(localStorage.getItem('weekendly-guide'))
  )

  await page.reload()

  await expect.poll(async () => {
    return page.evaluate(() =>
      JSON.parse(localStorage.getItem('weekendly-guide'))
    )
  }).toEqual(before)
})
