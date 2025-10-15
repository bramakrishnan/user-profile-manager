# user-profile-manager

Monorepo scaffold for a small user profile manager with backend and frontend workspaces.

Prerequisites

- Node 20+
- pnpm

Setup

```powershell
pnpm install
cp apps/backend/.env.example apps/backend/.env
cp apps/frontend/.env.example apps/frontend/.env

# Start a single app:
pnpm --filter @upm/backend dev
pnpm --filter @upm/frontend dev

# Or run both concurrently from the repo root:
pnpm dev
```

App URLs

- Frontend: http://localhost:5173
- Backend: http://localhost:4000

This repository uses pnpm workspaces. The root `dev` script runs both backend and frontend concurrently.

# user-profile-manager

Monorepo scaffold for a small user profile manager with backend and frontend workspaces.

Quick start

```bash
pnpm install
pnpm dev
```

This repository uses pnpm workspaces. The root `dev` script runs both backend and frontend concurrently.
