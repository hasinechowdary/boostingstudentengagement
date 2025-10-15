# Boost Frontend (Vite + React)

This is a minimal React frontend that connects to your Express backend.
It expects the backend API to be reachable at `http://localhost:3000/api`.
Vite dev server proxies `/api` to the backend by default (see vite.config.js).

## Quick start

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start dev server:
   ```bash
   npm run dev
   ```
3. Open http://localhost:5173

Pages included:
- / - Home
- /opportunities - List and sign up for opportunities
- /dashboard - Student dashboard (shows students and hours)
- /admin - Admin panel to create opportunities

Notes:
- This is a lightweight starter. For production, add auth, input validation, and error handling.
