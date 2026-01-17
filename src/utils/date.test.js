import { formatDate, daysAgo } from './date.js'

test('formatDate returns YYYY-MM-DD', () => {
  expect(formatDate(new Date('2026-01-05'))).toBe('2026-01-05')
})

test('daysAgo returns a past date string', () => {
  const d = daysAgo(1)
  expect(d).toMatch(/^\d{4}-\d{2}-\d{2}$/)
})
