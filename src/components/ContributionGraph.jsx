'use client'
import { useMemo } from 'react'

export default function ContributionGraph({ habits = [] }) {
  const weeks = useMemo(() => {
    const days = []
    const today = new Date()
    for (let i = 51 * 7; i >= 0; i--) {
      const d = new Date(today)
      d.setDate(today.getDate() - i)
      days.push(d.toISOString().split('T')[0])
    }
    const result = []
    for (let i = 0; i < days.length; i += 7) {
      result.push(days.slice(i, i + 7))
    }
    return result
  }, [])

  const countByDay = useMemo(() => {
    const map = {}
    habits.forEach(h => h.history?.forEach(day => { map[day] = (map[day] || 0) + 1 }))
    return map
  }, [habits])

  const level = (day) => {
    const c = countByDay[day] || 0
    if (c === 0) return 'bg-gray-100 dark:bg-slate-700'
    if (c === 1) return 'bg-green-300 dark:bg-green-900'
    if (c === 2) return 'bg-green-400 dark:bg-green-700'
    return 'bg-green-600 dark:bg-green-500'
  }

  if (habits.length === 0) {
    return (
      <div className="mt-4 p-4 rounded-lg bg-gray-50 dark:bg-slate-700 text-sm text-gray-500">
        Add a habit to see your contribution graph.
      </div>
    )
  }

  return (
    <div className="mt-4">
      <h3 className="text-sm font-semibold mb-2">Contribution Graph</h3>
      <div className="flex gap-1 overflow-x-auto">
        {weeks.map((week, wi) => (
          <div key={wi} className="flex flex-col gap-1">
            {week.map((day, di) => (
              <div key={di} title={day} className={`w-3 h-3 rounded-sm ${level(day)}`} />
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
