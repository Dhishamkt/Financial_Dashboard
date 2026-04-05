# FinFlow — Finance Dashboard

A clean React + Vite finance dashboard interface built with mock data and client-side state management.

## What this project includes

- Dashboard overview with summary cards for total balance, monthly income, and expenses
- Time-based balance trend visualization using `recharts`
- Categorical spending breakdown chart for March 2024
- Transactions section with search, category filtering, type filtering, and sortable columns
- Role simulation via a viewer/admin dropdown that controls add transaction access
- Insights section with highest spending category, month-over-month comparison, savings rate, and breakdown bars
- Context-based state management for transactions, filters, active page, and role

## How it meets the assignment requirements

### 1. Dashboard Overview
- `src/components/SummaryCards.jsx`: Total Balance, Monthly Income, Monthly Expenses
- `src/components/BalanceTrendChart.jsx`: 6-month balance trend chart
- `src/components/SpendingBreakdownChart.jsx`: spending breakdown pie chart

### 2. Transactions Section
- `src/components/TransactionsTable.jsx` shows date, amount, category, type, and description
- Supports search, category filter, type filter, and sort by date/category/amount
- Displays an empty state when no results match filters

### 3. Basic Role Based UI
- `src/components/Sidebar.jsx` includes a `viewer` / `admin` role selector
- `src/components/Header.jsx` disables the add transaction button when role is `viewer`
- `src/components/AddTransactionModal.jsx` lets admin users add transactions locally

### 4. Insights Section
- `src/components/InsightsSection.jsx` computes useful observations from mock transactions
- Shows highest spending category, monthly spending comparison, savings rate, and category distribution

### 5. State Management
- `src/context/AppContext.jsx` uses React Context and `useMemo` to manage application state cleanly
- Transactions, filters, sort, active tab, and role are all stored in context

### 6. UI and UX
- Responsive layout with sidebar, dashboard cards, charts, and tables
- Clean dark-style theme with clear typography and spacing
- Handles no-data / filtered-empty states gracefully

## Setup Instructions

```bash
npm install
npm run dev
```

Then open the local Vite URL shown in the terminal.

## Build

```bash
npm run build
```

## Notes

- This is a frontend-only project using mock data from `src/data/mockData.js`
- No backend is required
- The role switch is simulated on the frontend for demo purposes
