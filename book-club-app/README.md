# Book Club App Frontend

This frontend is built with React + Vite.

## Environment setup

Create a local env file:

```bash
cp .env.example .env
```

Variables:

- `VITE_API_BASE_URL`: backend API base URL used at build/runtime by Vite.
  - Local default: `http://localhost:5000`

## Scripts

From `book-club-app/`:

- `npm run dev`: start Vite dev server (default port `5173`)
- `npm run build`: build production assets to `dist/`
- `npm run preview`: preview the production build
- `npm run lint`: run ESLint
- `npm run test`: run Vitest

## Local development flow

1. Start backend from repository root with Docker Compose.
2. Start frontend with `npm run dev`.
3. Open the URL printed by Vite (commonly `http://localhost:5173`).
