# LOOQING — MVP (Next.js 14 + Tailwind + Prisma)

Multi-category services marketplace (barbers, mechanics, tutors, cleaners, etc.).
This repo includes:
- Marketing pages (Home, How it works)
- Provider signup (lead capture) with API + Prisma
- Search & profile stubs for expansion

## Quick start (SQLite local)

```bash
npm install
npm run prisma:generate
npm run prisma:migrate
npm run dev
```

Open http://localhost:3000, then test /signup.

## Deploy (Vercel + Postgres/Supabase)
For production, use the Postgres-ready variant or update `prisma/schema.prisma` datasource to `postgresql` and set `DATABASE_URL` in your env. Then run migrations and deploy.


## Using Postgres / Supabase (Production-ready)

1. Create a Supabase project and copy the `DATABASE_URL`.
2. Create a `.env` file in the project root with that URL.
3. Generate client & run migrations:
```
npm install
npm run prisma:generate
npx prisma migrate deploy
```
4. On Vercel, add `DATABASE_URL` in Environment Variables and deploy.
