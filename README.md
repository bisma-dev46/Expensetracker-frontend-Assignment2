# ExpenseTracker — Assignment 2

Full-stack Personal Expense Tracker built with Node.js, Express, the `fs` module (no MongoDB), React (Vite), and Tailwind CSS.

## Full Name
[Bisma Ashfaq]


## screenshot
![Project Screenshot](screenshot.png)




## How to Run

### Backend
```bash
cd expensetracker-backend
npm install
npm run dev
```
Runs on **http://localhost:3000**. `expenses.json` is auto-created in `data/` after the first POST request.

### Frontend
```bash
cd expensetracker-frontend
npm install
npm run dev
```
Runs on **http://localhost:5173**.

> Run both servers at the same time in two separate terminals.

## Completed Features

**Frontend**
- React (Vite) + Tailwind CSS v3 — no plain CSS
- Dedicated API layer (`src/api/expenseApi.js`) — all fetch calls live here
- Component structure: `ExpenseForm`, `ExpenseList`, `ExpenseItem`, `FilterBar`, `StatsPanel`
- `App.jsx` holds all state: expenses, stats, loading, error, filters
- Filters re-fetch expenses via `useEffect` dependency array
- Create/delete re-fetch both the list and stats
- Delete confirmation via `window.confirm`
- Category badges with Tailwind color classes, PKR currency formatting, readable dates

## Bonus Features Completed (+10)

**1. Inline Edit (+3)**
Click directly on an expense's title or amount in the list to edit it in place — no separate form. Press `Enter` to save or `Escape` to cancel; saving also blurs the field. Implemented in `ExpenseItem.jsx`, wired through `App.jsx`'s `handleUpdate`, which calls the existing `updateExpense` API function.

**2. Dark Mode Toggle (+2)**
A 🌙/☀️ button in the header toggles dark mode across the whole app using Tailwind's `dark:` class strategy (`darkMode: 'class'` in `tailwind.config.js`). No external state library — just a `darkMode` boolean in `App.jsx` that adds/removes the `dark` class on a wrapping `<div>`.

**3. CSV Export (+3)**
`GET /api/expenses/export` streams a downloadable `expenses.csv` file, built by hand from the JSON data already read via `fileHelper.js` — no external CSV library used. Registered in `expenseRoutes.js` **before** `/:id` (same reasoning as `/stats`). An "Export CSV" button in the frontend header opens this endpoint directly.

**4. Backend Deployment (+2)**
Deploy-ready as-is. To deploy on **Render** (free tier):

1. Push `expensetracker-backend/` to its own GitHub repo (`.env` is already in `.gitignore`)
2. Go to render.com → New → Web Service → connect the repo
3. Build Command: `npm install`, Start Command: `npm start`
4. Deploy — Render gives a live URL like `https://expensetracker-backend-xxxx.onrender.com`
5. Update `API_BASE` in `expensetracker-frontend/src/api/expenseApi.js` and the export URL in `App.jsx` to that live URL; update `origin` in `server.js`'s `cors()` call to your deployed frontend's URL
6. Paste the live URL here: `[YOUR LIVE URL HERE]`

(Railway follows the same steps — New Project → Deploy from GitHub → same build/start commands.)


## Notes
- `fs` is imported only inside `utils/fileHelper.js`.
- `node_modules/` is excluded — run `npm install` in both folders before starting.
