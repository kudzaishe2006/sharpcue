# Repository Guidelines for SharpCue

## Project Context

SharpCue is a multi-tenant, zero-app-download digital loyalty card and automated WhatsApp/SMS appointment reminder SaaS built for barbershops, hair salons, nail studios, and spas.

## Tech Stack & Conventions

- **Framework:** Next.js 15+ (App Router), TypeScript (strict mode), Tailwind CSS, Shadcn/UI.
- **Database & Auth:** Supabase (PostgreSQL with Row-Level Security). Every tenant-scoped table must include `shop_id uuid NOT NULL REFERENCES shops(id)` and strict RLS policies.
- **QR & Passes:** `qrcode` for QR generation; responsive Web Pass (`/pass/[passToken]`) as the primary universal pass, structured to support Apple Wallet (`.pkpass`) and Google Wallet APIs in a later phase.
- **Messaging Abstraction:** Isolate WhatsApp/SMS logic inside `src/lib/messaging/` behind a provider interface (`sendReminder`, `sendWinBack`, `sendWelcomePass`) so providers can be swapped without touching UI/business logic.
- **Phone Numbers:** Normalize all phone numbers to E.164 format (default country code `+263`, configurable per shop).
- **Customer Verification:** Issue the web pass immediately. Prefer WhatsApp verification. Until verified, allow counter stamps but block messaging, phone-based recovery, and referral rewards. Do not silently fall back to SMS.

## Coding Rules

- Keep server actions and API route handlers thin; put business logic in `src/services/`.
- Validate all external inputs with `zod`.
- Mobile-first UI: staff scanner and customer onboarding must work on 360px–430px viewports with one-handed tap targets (`min-h-11`).
- Never commit secrets; document required environment variables in `.env.example`.
- Keep stamp and reward events auditable. Undo must reverse a specific action instead of deleting history.
- Appointments do not automatically award loyalty stamps; staff confirms the visit separately.
- Development demo data must not be inserted into production migrations.

## Verification Commands

Before finishing implementation tasks, run:

1. `npm run typecheck` (or `npx tsc --noEmit`)
2. `npm run lint`
3. `npm run build`

Fix type, lint, or build errors before concluding.
