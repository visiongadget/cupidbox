# CupidBox — Vercel migration

This repository is being rebuilt from the legacy PHP site into a Vercel-compatible Next.js application.

## Local setup

1. Install Node.js 20+.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local` and provide a PostgreSQL URL.
4. Run `npm run dev`.

## Migration safety

- Never commit real PayPlus keys, database credentials, or admin passwords.
- Payment success must be verified server-side using PayPlus callbacks/webhooks before marking an order paid.
- Admin access will use secure server-side sessions, not API keys in query strings.

## Status

Foundation files added. UI migration, schema, secure order APIs, payment flow, admin and deployment setup are upcoming work.
