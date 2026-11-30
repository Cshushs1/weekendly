import { describe, it, expect } from 'vitest'
import { rankActivities } from '../src/utils/recommendation.js'

const activities = [
  {
    id: 1,
    category: 'Arts',
    tags: ['Arts'],
    price: 95,
    weather: 'Indoor',
    baseMatch: 85
  },
  {
    id: 2,
    category: 'Markets',
    tags: ['Markets'],
    price: 0,
    weather: 'Mixed',
    baseMatch: 85
  },
  {
    id: 3,
    category: 'Music',
    tags: ['Music'],
    price: 180,
    weather: 'Indoor',
    baseMatch: 85
  },
  {
    id: 4,
    category: 'Chill',
    tags: ['Chill'],
    price: 60,
    weather: 'Mixed',
    baseMatch: 85
  }
]

describe('Weekendly Recommendation System', () => {

  it('prioritizes matching interests', () => {
    const result = rankActivities(
      activities, 'Arts', 100, 'Friends'
    )
    expect(result[0].id).toBe(1)
  })

  it('prioritizes affordable activities', () => {
    const result = rankActivities(
      activities, 'Music', 100, 'Friends'
    )
    expect(result[0].price).toBeLessThanOrEqual(100)
  })

  it('considers companion preferences', () => {
    const friends = rankActivities(
      activities, 'Markets', 100, 'Friends'
    )
    const solo = rankActivities(
      activities, 'Markets', 100, 'Solo'
    )
    expect(friends[0].match).toBeGreaterThan(solo[0].match)
  })

  it('returns no more than three recommendations', () => {
    const result = rankActivities(
      activities, 'Arts', 100, 'Friends'
    )
    expect(result.length).toBeLessThanOrEqual(3)
  })

  it('handles an empty activity list', () => {
    expect(
      rankActivities([], 'Arts', 100, 'Friends')
    ).toEqual([])
  })

  it('keeps match scores within valid limits', () => {
    const result = rankActivities(
      activities, 'Arts', 100, 'Friends'
    )
    result.forEach(activity => {
      expect(activity.match).toBeGreaterThanOrEqual(68)
      expect(activity.match).toBeLessThanOrEqual(98)
    })
  })

  it('does not modify the original activity data', () => {
    const original = JSON.stringify(activities)
    rankActivities(activities, 'Arts', 100, 'Friends')
    expect(JSON.stringify(activities)).toBe(original)
  })

  it('produces consistent results for identical inputs', () => {
    const first = rankActivities(
      activities, 'Arts', 100, 'Friends'
    )
    const second = rankActivities(
      activities, 'Arts', 100, 'Friends'
    )
    expect(first).toEqual(second)
  })
})
