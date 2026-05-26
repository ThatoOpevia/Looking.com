# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Repository layout

The actual Next.js project lives in `looqing-mvp-next-pg/`, not at the repo root. All `npm`, `npx prisma`, and `next` commands must be run from inside that directory.

```
Looking.com/
└── looqing-mvp-next-pg/   ← cwd for all dev commands
    ├── app/               Next.js 14 App Router pages + API routes
    ├── components/        Shared React components (NavBar, Footer)
    ├── lib/               prisma client singleton, CATEGORIES constant
    ├── prisma/schema.prisma
    └── public/
```

## Commands

Run from `looqing-mvp-next-pg/`:

```bash
npm install                 # also runs `prisma generate` via postinstall
npm run dev                 # Next dev server on :3000
npm run build               # next build (runs typecheck via tsc + lint)
npm run start               # serve production build
npm run lint                # eslint . (eslint-config-next)
npm run prisma:generate     # regenerate Prisma client after schema edits
npm run prisma:migrate      # ⚠ `prisma migrate dev --name init` — only safe for the first migration; use `npx prisma migrate dev --name <slug>` for subsequent ones
npx prisma migrate deploy   # production migration (Vercel)
npm run prisma:studio       # GUI for the DB
```

There is no test runner configured.

## Architecture

Next.js 14 App Router + Tailwind + Prisma (Postgres). The product is an MVP marketplace where service providers submit a lead via `/signup`; consumer-facing search/profile pages exist only as stubs.

**Data flow for the live feature (provider lead capture):**
1. `app/signup/page.tsx` — client component, `react-hook-form` + `zod` schema validates input.
2. POSTs JSON to `app/api/leads/route.ts`.
3. The API route does `prisma.lead.create({ data })` with the raw payload — **server-side validation is not duplicated**, so the zod schema on the client is the only guard. Re-validate server-side before relying on field shapes if you extend this.
4. `lib/prisma.ts` exposes a global-cached `PrismaClient` to avoid hot-reload connection leaks.

**Prisma models** (`prisma/schema.prisma`): `Lead`, `User`, `ProviderProfile`. Only `Lead` is wired into the app today. `ProviderProfile.categories` / `tags` / `deliveryTypes` are stored as `String` (CSV) rather than arrays — schema was carried over from a SQLite variant.

**Routing conventions:** App Router file conventions. Pages are server components by default; anything using hooks (`signup`, `search`, `NavBar`) opens with `'use client'`. The home page links to `/c/[slug]` for category browsing, but **that route does not exist yet** — adding it is a likely next task.

**Styling:** Tailwind with shorthand component classes (`.btn`, `.input`, `.card`, `.section`, `.container`, `.label`) defined in `app/globals.css` via `@apply`. Brand colors (`brand`, `brand.dark`, `brand.accent`) are extended in `tailwind.config.ts` — prefer these utilities over re-declaring colors.

## Known gotchas

- **README says SQLite for local dev, but `schema.prisma` is already on `postgresql`.** A `DATABASE_URL` (e.g. Supabase) is required even locally; there is no SQLite fallback. To work offline, either switch the datasource to `sqlite` + `file:./dev.db` or run a local Postgres.
- **`@hookform/resolvers` is imported in `app/signup/page.tsx` but is not declared in `package.json`.** Builds may fail on a fresh `npm install`. If you touch signup, add `"@hookform/resolvers": "^3.x"` to `dependencies`.
- **`@/` import alias is used everywhere but `tsconfig.json` has no `paths`/`baseUrl` block.** Next.js's default resolver tolerates this in some setups; if TS or your editor complains, add `"baseUrl": "."` and `"paths": { "@/*": ["./*"] }` to `compilerOptions`.
- `npm run prisma:migrate` is hard-coded to `--name init`. Don't use it after the first migration — call `npx prisma migrate dev --name <change>` directly.

## Deployment

Target is Vercel + Postgres (Supabase). Set `DATABASE_URL` in Vercel env vars and run `npx prisma migrate deploy` as part of release. `next.config.mjs` allows images from any HTTPS host (`remotePatterns: [{ protocol: 'https', hostname: '**' }]`).
