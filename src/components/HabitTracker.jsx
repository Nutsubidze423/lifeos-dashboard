'use client'
import { useReducer, useEffect, useMemo } from 'react'
import ContributionGraph from '@/components/ContributionGraph'
import Button from '@/components/Button'

function habitReducer(state, action) {
  switch (action.type) {
    case 'add':
      return [...state, { id: Date.now(), name: action.name, completed: false, history: [] }]
    case 'toggle': {
      const today = new Date().toISOString().split('T')[0]
      return state.map(h => {
        if (h.id !== action.id) return h
        const done = !h.completed
        const history = done ? [...new Set([...(h.history || []), today])] : (h.history || []).filter(d => d !== today)
        return { ...h, completed: done, history }
      })
    }
    case 'delete':
      return state.filter(h => h.id !== action.id)
    case 'import':
      return action.data
    default:
      return state
  }
}

function getStreak(history) {
  const set = new Set(history || [])
  let streak = 0
  const d = new Date()
  while (set.has(d.toISOString().split('T')[0])) {
    streak++
    d.setDate(d.getDate() - 1)
  }
  return streak
}

function getWeeklySummary(habits) {
  const today = new Date()
  const week = []
  for (let i = 6; i >= 0; i--) {
    const d = new Date(today)
    d.setDate(today.getDate() - i)
    week.push(d.toISOString().split('T')[0])
  }
  const total = habits.reduce((sum, h) => sum + (h.history || []).filter(d => week.includes(d)).length, 0)
  return { total, week }
}

export default function HabitTracker() {
  const [habits, dispatch] = useReducer(habitReducer, [], () => {
    try {
      return JSON.parse(localStorage.getItem('habits')) || []
    } catch {
      return []
    }
  })

  useEffect(() => {
    localStorage.setItem('habits', JSON.stringify(habits))
  }, [habits])

  const summary = useMemo(() => getWeeklySummary(habits), [habits])

  const exportData = () => {
    const blob = new Blob([JSON.stringify(habits, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'habits.json'
    a.click()
  }

  const importData = (file) => {
    const reader = new FileReader()
    reader.onload = (e) => {
      try {
        dispatch({ type: 'import', data: JSON.parse(e.target.result) })
      } catch {}
    }
    reader.readAsText(file)
  }

  return (
    <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow">
      <h2 className="text-xl font-semibold mb-4">Habit Tracker</h2>
      <div className="mb-4 p-3 bg-indigo-50 dark:bg-slate-700 rounded text-sm">
        This week: <strong>{summary.total}</strong> completions
      </div>
      <form
        onSubmit={(e) => {
          e.preventDefault()
          const name = e.target.habit.value.trim()
          if (name) dispatch({ type: 'add', name })
          e.target.reset()
        }}
        className="flex gap-2 mb-4"
      >
        <input name="habit" placeholder="New habit" className="flex-1 border p-2 rounded dark:bg-slate-700 dark:border-slate-600" />
        <Button>Add</Button>
      </form>
      <ul className="space-y-2 mb-4">
        {habits.map(h => (
          <li key={h.id} className="flex items-center gap-3 justify-between group">
            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                checked={h.completed}
                onChange={() => dispatch({ type: 'toggle', id: h.id })}
              />
              <span className={h.completed ? 'line-through' : ''}>{h.name}</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-xs text-gray-500">🔥 {getStreak(h.history)}</span>
              <button onClick={() => dispatch({ type: 'delete', id: h.id })} className="text-red-500 opacity-0 group-hover:opacity-100">×</button>
            </div>
          </li>
        ))}
      </ul>
      <div className="flex gap-2 mb-4">
        <Button onClick={exportData} variant="secondary">Export</Button>
        <label className="px-4 py-2 rounded bg-gray-200 text-gray-800 hover:bg-gray-300 dark:bg-slate-700 dark:text-gray-100 cursor-pointer">
          Import
          <input type="file" accept="application/json" className="hidden" onChange={(e) => e.target.files[0] && importData(e.target.files[0])} />
        </label>
      </div>
      <ContributionGraph habits={habits} />
    </div>
  )
}
