# Finance Dashboard UI

A React + TypeScript dashboard built from mock data to help users understand their financial activity.

## Features

- Dashboard overview cards for total balance, income, and expenses
- Time-based visualization for monthly income, expense, and balance trend
- Categorical visualizations for spending breakdown (pie + bar)
- Transactions table with filtering, search, and sorting
- Advanced filters: date range + multi-category selection
- Frontend-only role simulation (`Viewer` and `Admin`)
  - Viewer: read-only access
  - Admin: can add, edit, and delete transactions
- Insights section with highest spending category and monthly comparison
- Responsive layout and empty-state handling
- Local persistence using browser `localStorage`
- Light/Dark mode toggle
- Export current filtered results as CSV or JSON

## Tech Stack

- React
- TypeScript
- Vite
- Recharts

## Getting Started

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

Preview production build:

```bash
npm run preview
```

## Notes

- Initial data is mock data in `src/App.tsx`, then persisted in `localStorage`.
- Role behavior is intentionally frontend-only to demonstrate UI-level RBAC behavior.
- If Node warns about version compatibility, upgrade Node to `22.12+` (or `20.19+`) for the cleanest Vite experience.
