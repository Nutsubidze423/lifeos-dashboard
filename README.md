# LifeOS Dashboard

A personal productivity dashboard built with Next.js, React, and Tailwind CSS. Track habits, visualize consistency with a GitHub-style contribution graph, and switch between light and dark modes.

## Features

- Dark / light mode with localStorage persistence
- Responsive sidebar navigation with mobile menu
- Habit tracker with weekly summaries and streaks
- GitHub-style contribution graph for habit history
- Export and import habits as JSON
- localStorage persistence for all user data

## Tech Stack

- Next.js 14
- React 18
- Tailwind CSS
- localStorage

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Build for Production

```bash
npm run build
```

## Project Structure

```
src/
  app/            # Next.js app router pages
  components/     # React components (Sidebar, HabitTracker, ContributionGraph, Button)
public/
```

## License

MIT
