'use client'
export default function Button({ children, onClick, variant = 'primary', type = 'button' }) {
  const classes = variant === 'primary'
    ? 'bg-indigo-600 text-white hover:bg-indigo-700'
    : 'bg-gray-200 text-gray-800 hover:bg-gray-300 dark:bg-slate-700 dark:text-gray-100'
  return (
    <button type={type} onClick={onClick} className={`px-4 py-2 rounded ${classes}`}>
      {children}
    </button>
  )
}
