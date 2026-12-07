# Personal Portfolio

Monorepo for a personal portfolio application with:

- **Frontend**: Next.js + TypeScript + Tailwind CSS
- **Backend**: NestJS + Prisma + JWT auth
- **Shared package**: shared API/types/utilities used by frontend and backend

The app includes:

- Public portfolio pages (`/`, `/projects`, `/blog`, `/about`, `/contact`)
- Admin dashboard (`/dashboard`) with content management for projects, blog posts, skills, experience, and contact messages
- Backend role-protected management endpoints for admin operations

---

## Repository structure

```text
personal-portfolio/
├─ apps/
│  ├─ frontend/   # Next.js app
│  └─ backend/    # NestJS API
├─ packages/
│  └─ shared/     # Shared types/api/utils
├─ package.json
├─ pnpm-workspace.yaml
└─ turbo.json
```

---

## Prerequisites

- Node.js 22+
- pnpm 12+

> This repo is configured for **pnpm workspaces** and **Turborepo**.

---

## Setup

```bash
pnpm install
```

Copy environment template and configure values:

```bash
cp env.example .env
```

Important variables:

- `DATABASE_URL` (backend Prisma connection)
- `JWT_SECRET` (backend auth)
- `PORTFOLIO_API_URL` (frontend server-side catalog proxy target, e.g. `http://localhost:3001`)
- `NEXT_PUBLIC_API_URL` (public frontend API base, e.g. `http://localhost:3001/api`)

---

## Database setup (Prisma)

From the repository root:

```bash
pnpm --filter backend prisma:generate
pnpm --filter backend prisma:migrate
pnpm --filter backend prisma:seed
```

Seed command creates demo portfolio content and an admin user:

- Email: `admin@portfolio.local`
- Password: `ChangeMe123!`

> Change this password immediately after first login.

---

## Run locally

Run all apps with Turborepo:

```bash
pnpm dev
```

Or run a single app:

```bash
pnpm --filter frontend dev
pnpm --filter backend start:dev
```

Default local URLs:

- Frontend: `http://localhost:3000`
- Backend: `http://localhost:3001`

---

## Build

Build all workspace packages/apps:

```bash
pnpm build
```

Build a single app:

```bash
pnpm --filter frontend build
pnpm --filter backend build
```

---

## Scripts (root)

- `pnpm dev` – run development tasks across workspace
- `pnpm build` – build all packages/apps
- `pnpm lint` – run lint across workspace
- `pnpm test` – run tests across workspace

---

## Notes

- Frontend uses a shared global header/navigation from `_app.tsx`.
- Frontend project/blog catalogs are loaded through `pages/api/catalog/[collection].ts`, which proxies to `PORTFOLIO_API_URL` (or falls back to `NEXT_PUBLIC_API_URL`).

---

## Troubleshooting (pnpm/Corepack on Windows)

If `pnpm` fails with errors like:

- `Cannot find module ...\corepack\...\pnpm.cjs`
- or `corepack enable` returns `EPERM`

you likely have a broken Corepack shim/cache or PATH precedence issue.

Quick recovery:

1. Install pnpm globally (user scope):

```powershell
npm install -g pnpm@12
```

2. Ensure `%APPDATA%\npm` is first in your user PATH:

```powershell
$p = [Environment]::GetEnvironmentVariable('Path','User')
$target = "$env:APPDATA\npm"
if (-not ($p -split ';' | Where-Object { $_ -eq $target })) {
  [Environment]::SetEnvironmentVariable('Path', "$target;$p", 'User')
}
```

3. Open a **new terminal** and verify:

```powershell
where.exe pnpm
pnpm --version
```

If `where.exe pnpm` still shows a system shim first (for example under `D:\ProgramFiles\nodejs`), fix PATH order or remove the broken shim.

---

## Contributing

See [CONTRIBUTING.md](./CONTRIBUTING.md).
