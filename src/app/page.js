'use client'
import { useState, useEffect, memo } from 'react'
import Sidebar from '@/components/Sidebar'
import HabitTracker from '@/components/HabitTracker'

const Header = memo(function Header({ darkMode, setDarkMode, menuOpen, setMenuOpen }) {
  return (
    <header className="mb-6 flex justify-between items-center">
      <div className="flex items-center gap-3">
        <button
          className="md:hidden p-2 rounded bg-white dark:bg-slate-800 shadow"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>
        <h1 className="text-2xl font-bold">LifeOS Dashboard</h1>
      </div>
      <button
        onClick={() => setDarkMode(!darkMode)}
        className="px-4 py-2 rounded-lg bg-indigo-600 text-white"
      >
        {darkMode ? 'Light' : 'Dark'}
      </button>
    </header>
  )
})

export default function Home() {
  const [darkMode, setDarkMode] = useState(() => {
    try {
      return localStorage.getItem('theme') === 'dark'
    } catch {
      return false
    }
  })
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    if (darkMode) document.documentElement.classList.add('dark')
    else document.documentElement.classList.remove('dark')
    localStorage.setItem('theme', darkMode ? 'dark' : 'light')
  }, [darkMode])

  return (
    <div className="flex min-h-screen bg-gray-50 dark:bg-slate-900 text-gray-900 dark:text-gray-100">
      <div className={`${menuOpen ? 'block' : 'hidden'} md:block`}>
        <Sidebar />
      </div>
      <main className="flex-1 p-4 md:p-6">
        <Header darkMode={darkMode} setDarkMode={setDarkMode} menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
        <HabitTracker />
      </main>
    </div>
  )
}
