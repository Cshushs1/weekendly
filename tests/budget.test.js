import { describe, it, expect } from 'vitest'
import { rankActivities } from '../src/utils/recommendation.js'

const activities = [
  {
    id: 1,
    category: 'Arts',
    tags: ['Arts'],
    price: 50,
    weather: 'Indoor',
    baseMatch: 85
  },
  {
    id: 2,
    category: 'Arts',
    tags: ['Arts'],
    price: 100,
    weather: 'Indoor',
    baseMatch: 85
  },
  {
    id: 3,
    category: 'Arts',
    tags: ['Arts'],
    price: 200,
    weather: 'Indoor',
    baseMatch: 85
  }
]

describe('Strict Budget Filtering', () => {
  it('excludes activities exceeding the budget', () => {
    const result = rankActivities(
      activities, 'Arts', 100, 'Friends'
    )
    expect(result.every(a => a.price <= 100)).toBe(true)
  })

  it('includes activities equal to the budget', () => {
    const result = rankActivities(
      activities, 'Arts', 100, 'Friends'
    )
    expect(result.some(a => a.price === 100)).toBe(true)
  })

  it('returns an empty list when nothing is affordable', () => {
    const result = rankActivities(
      activities, 'Arts', 10, 'Friends'
    )
    expect(result).toEqual([])
  })
})
