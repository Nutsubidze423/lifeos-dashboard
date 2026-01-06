'use client'
import { useState, useEffect } from 'react'
import ContributionGraph from '@/components/ContributionGraph'

export default function HabitTracker() {
  const [habits, setHabits] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('habits')) || []
    } catch {
      return []
    }
  })

  useEffect(() => {
    localStorage.setItem('habits', JSON.stringify(habits))
  }, [habits])

  const addHabit = (name) => {
    setHabits([...habits, { id: Date.now(), name, completed: false, history: [] }])
  }

  return (
    <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow">
      <h2 className="text-xl font-semibold mb-4">Habit Tracker</h2>
      <form
        onSubmit={(e) => {
          e.preventDefault()
          const name = e.target.habit.value.trim()
          if (name) addHabit(name)
          e.target.reset()
        }}
        className="flex gap-2 mb-4"
      >
        <input name="habit" placeholder="New habit" className="flex-1 border p-2 rounded dark:bg-slate-700 dark:border-slate-600" />
        <button type="submit" className="px-4 py-2 bg-indigo-600 text-white rounded">Add</button>
      </form>
      <ul className="space-y-2 mb-4">
        {habits.map(h => (
          <li key={h.id} className="flex items-center gap-3">
            <input
              type="checkbox"
              checked={h.completed}
              onChange={() => setHabits(habits.map(x => x.id === h.id ? { ...x, completed: !x.completed } : x))}
            />
            <span>{h.name}</span>
          </li>
        ))}
      </ul>
      <ContributionGraph habits={habits} />
    </div>
  )
}
