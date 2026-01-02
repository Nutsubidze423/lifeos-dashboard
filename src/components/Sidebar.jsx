'use client'
import { useState } from 'react'

const links = [
  { name: 'Dashboard', href: '#' },
  { name: 'Habits', href: '#habits' },
  { name: 'Stats', href: '#stats' },
]

export default function Sidebar() {
  const [active, setActive] = useState('Dashboard')
  return (
    <aside className="w-64 bg-white dark:bg-slate-800 border-r dark:border-slate-700 p-4 hidden md:block">
      <div className="text-xl font-bold mb-6">LifeOS</div>
      <nav>
        {links.map((link) => (
          <a
            key={link.name}
            href={link.href}
            onClick={() => setActive(link.name)}
            className={`block px-4 py-2 rounded-lg hover:bg-indigo-50 dark:hover:bg-slate-700 ${
              active === link.name ? 'bg-indigo-50 dark:bg-slate-700 text-indigo-600 dark:text-indigo-300' : ''
            }`}
          >
            {link.name}
          </a>
        ))}
      </nav>
    </aside>
  )
}
