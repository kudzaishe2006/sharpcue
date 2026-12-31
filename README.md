# SharpCue

SharpCue is a mobile-first loyalty and client-retention platform for barbershops, salons, nail studios, and spas.

## Local setup

### Requirements

- Node.js 20.9 or newer
- npm
- A Supabase project for database and authentication work in later milestones

### Install and run

```powershell
npm install --offline=false
Copy-Item .env.example .env.local
npm run dev
```

Open <http://localhost:3000>. The foundation page runs without Supabase credentials. Supabase-backed features will require the URL and publishable key in `.env.local`.

Never put a Supabase secret or service-role key in a `NEXT_PUBLIC_` variable or commit `.env.local`.

## Commands

```powershell
npm run dev
npm run typecheck
npm run lint
npm run build
```

## Project structure

- `src/app/` — Next.js App Router pages and global styles
- `src/lib/supabase/` — browser and server Supabase client factories
- `docs/` — product decisions, visual direction, and milestone roadmap
- `supabase/migrations/` — database migrations (added in the database milestone)

## Environment variables

See `.env.example`. Copy it to `.env.local` for local values. Supabase project URL and publishable key are safe to expose to the browser only because database access must be protected with Row-Level Security. Never use a service-role/secret key in client code.

## Milestone workflow

Each completed milestone is committed and pushed to `main`. See [the roadmap](docs/ROADMAP.md) for status and scope.
