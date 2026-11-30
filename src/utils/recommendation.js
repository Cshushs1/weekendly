export function rankActivities(activities, mood, budgetLimit, company) {
  return activities
    .filter((activity) => activity.price <= budgetLimit)
    .map((activity) => {
      let score = activity.baseMatch

      if (mood === 'Surprise Me') {
        score += 2
      } else if (activity.tags.includes(mood)) {
        score += 6
      } else {
        score -= 5
      }

      if (activity.price <= budgetLimit) {
        score += 3
      } else {
        score -= 12
      }

      if (activity.weather === 'Indoor') {
        score += 2
      }

      if (company === 'Friends' && activity.category === 'Markets') {
        score += 2
      }

      if (company === 'Solo' && activity.category === 'Chill') {
        score += 3
      }

      return {
        ...activity,
        match: Math.max(68, Math.min(98, score)),
      }
    })
    .sort((a, b) => b.match - a.match)
    .slice(0, 3)
}
