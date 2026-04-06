# Ledgerly — Finance Dashboard

A responsive personal finance dashboard built as a frontend engineering screening project. Ledgerly demonstrates production-grade component architecture, real state management, role-based access control, and data visualization — going beyond typical intern-level submissions.

---

## Live Demo
[zorvyn-ledgerly.vercel.app](https://zorvyn-ledgerly.vercel.app)

---

## Screenshots
<img width="1901" height="967" alt="Screenshot 2026-04-05 170551" src="https://github.com/user-attachments/assets/a91380f9-0746-445d-8527-c02b8f0ccbda" />
<img width="1897" height="927" alt="Screenshot 2026-04-05 171910" src="https://github.com/user-attachments/assets/aef41c58-562e-49c1-882b-faf09e95a338" />



---

## Features

### Core Dashboard
- **Summary cards** — income, expenses, net balance, and savings rate with month-over-month % change
- **Income vs Expenses bar chart** — grouped monthly comparison across all available data
- **Monthly trend line chart** — income, expenses, and net balance plotted over time
- **Category breakdown donut chart** — visual spending split across all expense categories
- **Recent transactions panel** — last 5 transactions with category filter

### Role-Based Access Control (RBAC)
- Two roles: `admin` and `viewer`
- Viewers see Overview only — Transactions, Analytics, and Settings are hidden from the sidebar
- Admin-only actions: edit, and delete transactions (guarded at the context layer, not just the UI)
- Role can be toggled live via the Topbar for demo purposes

### UX
- **Nigerian Naira (₦) formatting** — all amounts use `en-NG` locale with `Intl.NumberFormat`
- **Responsive Design** - all components and features are built to fit all types of devices.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | React 18 (Vite) |
| Styling | Tailwind CSS |
| Charts | Recharts |
| State management | Context API + `useState` |
| Routing | React Router v6 |
| Language | JavaScript (ES2022) |
| AI | Claude AI |

---

## Project Structure

```
src/
├── components/
│   ├── Sidebar.jsx             # Nav + RBAC-filtered links + user info
│   ├── Topbar.jsx              # Page title, dark mode toggle, role switcher
│   ├── SummaryCards.jsx        # 4-card metrics grid
│   ├── IncomeExpenseChart.jsx  # Grouped bar chart (Recharts)
│   ├── MonthlyTrendChart.jsx   # Multi-line trend chart (Recharts)
│   ├── CategoryBreakdownChart.jsx  # Donut chart (Recharts)
│   └── RecentTransactions.jsx  # Filtered transaction list
├── context/
│   └── AppContext.jsx          # Global state — transactions, filters, role
├── data/
│   └── transactions.js         # 30 realistic mock transactions (3 months)
├── utils/
│   └── finance.js              # Pure functions: getSummary, filtering, calculations
├── pages/
│   └── Dashboard.jsx           # Main layout — composes all components
└── main.jsx
```

---

## Architecture Decisions

### Why Context API over Redux?
This project's state shape is flat — transactions, filters, and role. Redux adds boilerplate that isn't justified here. Context API with `useState` keeps the code readable and demonstrates knowing *when* to reach for heavier tools vs when not to.

### Why pure utility functions in `finance.js`?
All financial calculations (summary totals, month filtering, percentage changes) live in `src/utils/finance.js` as pure functions. This makes them independently testable and keeps components focused purely on rendering — a clean separation of concerns.

### RBAC at the context layer
Role guards (`if (role !== "admin") return`) sit inside `AppContext` action functions, not just the UI. This means even if a UI element is somehow rendered, the underlying data operation is still blocked. UI-only guards are not real access control.

### Mock data design
30 transactions across 3 months (February–April 2026) with realistic Nigerian Naira amounts, 10 categories, and a mix of income/expense types. This gives the charts meaningful variation to display rather than flat or identical bars.

### `useMemo` for derived data
Chart data and summary calculations are wrapped in `useMemo` inside each component, so they only recompute when `transactions` changes — not on every render.

---

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/your-username/ledgerly.git
cd ledgerly

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for production

```bash
npm run build
```

---

## Key Implementation Details

### Month-over-month % change
Summary cards compute % change by splitting transactions by month and comparing current month vs previous month. If there is no previous month data, the change indicator is hidden rather than showing a misleading value.

### Expense % change is sign-inverted
On the Expenses card, a decrease in spending renders green (positive) and an increase renders red (negative). This is intentional — lower spend is financially better, so the color logic is flipped relative to income.

### Category filter in transactions
The category dropdown filters the full transaction list first, then slices to 5. This means "last 5 in this category" — not "filter the last 5 overall" — which is the more useful behaviour.

---

## Potential Improvements

- Persist transactions to `localStorage` so data survives page refresh
- Connect to a real backend (Express + PostgreSQL) to replace mock data
- Add unit tests for `finance.js` utility functions with Vitest
- Importing CSV transactions files.

---

## Author

**Manasseh Owhologbo Todd**
Frontend Developer Intern Candidate
[GitHub](https://github.com/manassehtodd) · [LinkedIn](https://linkedin.com/in/manasseh-todd-942b54291)
