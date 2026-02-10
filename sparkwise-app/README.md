# Spark-Wise

Co-creative bedtime stories for parents and kids. See [SPARKWISE_PROJECT_OVERVIEW_1.md](../SPARKWISE_PROJECT_OVERVIEW_1.md) for product vision.

## Setup

1. Copy `.env.example` to `.env` and set `DATABASE_URL` (PostgreSQL on Supabase; see [ARCHITECTURE.md](docs/ARCHITECTURE.md) for the chosen stack). Optional: local Postgres for dev.
2. Run `npm install`.
3. Run `npx prisma generate`.
4. Run `npm run dev` and open http://localhost:3000.

If you don't have a database yet, use a placeholder URL in `.env` so `prisma generate` runs; DB connection is verified in Task 2.
