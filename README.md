# R&D Department — Landing Page & IT Registration

A Next.js app for the department's public landing page (with an
admin-editable Projects section) and a student **IT (Industrial Training)
registration + payment** flow, whether the student is attaching in the
department ("school-based") or with an external organisation.

## Features

- **Public landing page** — hero, about, and a Projects section pulled live
  from the database.
- **IT registration** (`/register`) — captures student + attachment details,
  branches the form based on School-based vs External mode.
- **Payment** (`/payment/[id]`) — a **demo** payment gateway (Card / Mobile
  Money) that simulates a successful charge and generates a reference number.
  No real payment provider is wired up — see "Going live with real
  payments" below.
- **Receipt** (`/receipt/[id]`) — printable confirmation.
- **Admin dashboard** (`/admin`) — protected by login:
  - Dashboard with application/payment stats
  - Applications list (filter by mode/status/payment, search) and detail
    view with approve/reject actions
  - Projects manager (create/edit/delete the cards shown on the landing page)

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000. Admin panel: http://localhost:3000/admin/login

Default admin credentials (change these — see below):

- Username: `admin`
- Password: `changeme123`

## Configuration

Environment variables (`.env.local`, already created for local dev):

| Variable | Purpose |
| --- | --- |
| `SESSION_SECRET` | Signs the admin session cookie. Already set to a random value for this machine. |
| `ADMIN_USERNAME` / `ADMIN_PASSWORD` | Seeds the first admin account **the first time the app runs** (i.e. the first time `data/db.json` is created). To change credentials after that, edit them in the app or delete `data/db.json` and restart with new env values (this wipes all data). |

Registration fee / currency: `lib/config.ts` (`REGISTRATION_FEE`, `CURRENCY` — currently ₦5,000).

## Data storage

Data is stored in a local JSON file at `data/db.json` (auto-created on first
run). This is fine for a single small department deployment; it is **not**
committed to git (see `.gitignore`) because it holds applicant PII and the
admin password hash. For heavier/concurrent production use, swap `lib/db.ts`
for a real database (e.g. Postgres via Prisma) — the function signatures in
that file are the only thing the rest of the app depends on.

## Going live with real payments

The current payment step is a clearly-labelled **demo/sandbox** flow — it
does not talk to any payment processor and no real card or mobile money
details are transmitted anywhere. To accept real payments you'll need to:

1. Create an account with a provider (e.g. Stripe, or an M-Pesa Daraja app
   for mobile money in Kenya) and obtain API keys.
2. Replace the logic in `app/api/payment/[id]/route.ts` with a real charge
   request to that provider's API, using your keys from a server-side env
   var (never commit them).
3. Handle the provider's webhook/callback to confirm payment asynchronously
   before marking the application as paid.

This wiring intentionally hasn't been done here since it requires your own
merchant account and credentials.

## Project structure

- `lib/db.ts` — data access layer (projects, applications, admins)
- `lib/auth.ts` — admin session cookie signing/verification
- `middleware.ts` — protects `/admin/*` and `/api/admin/*`
- `app/` — pages and API routes (App Router)
- `components/` — shared UI

### Demo payments are disabled in production

`POST /api/payment/[id]` marks an application as paid without any real
charge, so it returns 503 when `NODE_ENV=production` unless you set
`ALLOW_DEMO_PAYMENTS=true`. Replace it with a real provider integration
before going live. In production `SESSION_SECRET` is also required (the app
refuses to sign sessions without it).
