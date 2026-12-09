# Smart Restaurant

Multi-tenant QR ordering and restaurant management SaaS.

## Folder structure
```
smart-restaurant/
├── apps/
│   ├── api/   NestJS backend (REST, Swagger at /api/docs), Prisma schema in apps/api/prisma
│   └── web/   Next.js + Tailwind frontend
├── docker-compose.yml   PostgreSQL 16 + Redis 7 for local development
├── .env.example         Copy to .env
└── DEVELOPMENT_STATUS.md
```

## Setup (in order)
1. Install Node.js 20+ and Docker Desktop.
2. `cp .env.example .env`  (then change the two JWT secrets to long random text)
3. `docker compose up -d`   (starts the database and Redis)
4. `npm install`
5. `npm run prisma:generate -w apps/api`
6. `npm run db:migrate`  (when asked for a migration name, type `init`)
7. `npm run db:seed`
8. Terminal A: `npm run dev:api`   Terminal B: `npm run dev:web`

## Check it works
- http://localhost:4000/api/v1/health shows `{"status":"ok",...}`
- http://localhost:4000/api/docs shows the Swagger page
- http://localhost:3000 shows the dark Smart Restaurant page with "API status: online"
- `npm test` should report 5 passing tests

## Key decisions
- NestJS: enforces modules, guards and validation, which suits tenant isolation rules.
- Prisma + PostgreSQL: typed queries, migrations, and a shared-schema tenant model (every tenant table has `restaurantId`).
- Zod env validation: the API refuses to start with missing or weak secrets.
- Subscription plans are database rows, never hardcoded prices.
