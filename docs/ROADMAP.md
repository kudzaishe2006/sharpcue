# SharpCue Roadmap

## Status key

- **DONE** means the planning or implementation work is complete and reviewable.
- **NEXT** means it is the next planned work item.
- **NOT STARTED** means no implementation work has been done.

## Milestones

### 0. Product rules and MVP scope — DONE

- One flat prepaid shop plan; manual renewal can be used initially.
- Shop owners use Supabase email/password authentication.
- Customer gets a web pass immediately and can earn stamps while unverified.
- WhatsApp verification unlocks customer messaging, phone-based recovery, and referral rewards. No silent SMS fallback.
- Stamp history is preserved; rewards have separate availability and redemption state.
- Appointments do not automatically add stamps.
- Referrals qualify after the referred customer receives their first confirmed stamp.
- Missing a suggested return cycle never removes earned progress.
- Demo data is development-only; mock messages are labeled as simulated.

### 1. Visual direction and design system — DONE

See [Product Design Direction](PRODUCT-DESIGN.md). This records the starting visual system and interaction rules before UI implementation.

### 2. Repository foundation and setup docs — DONE

- Scaffold Next.js App Router with strict TypeScript, Tailwind CSS v4, ESLint, and shadcn/ui configuration.
- Add Supabase browser/server client factories using the publishable key and cookie-based SSR client.
- Add `.env.example` without secrets and document that the foundation page does not require Supabase credentials.
- Document local setup and the typecheck, lint, and production build commands.
- Add a branded foundation page using the agreed warm-neutral and lime-accent direction.

### 3. Database, authentication, and tenant isolation — NEXT

- Add Supabase schema and migrations for shops, membership, loyalty programs, customers, passes, stamp/reward events, appointments, referrals, and verification state as needed.
- Add role-aware RLS policies and tenant-safe relationships.
- Add a development-only demo shop seed.

### 4. Shop setup and loyalty program builder — NOT STARTED

- Shop profile and saved loyalty card settings.
- Brand colors, logo, stamp icon, thresholds, rewards, and service return cycle settings.
- Live pass preview and shop join QR.

### 5. Customer enrollment and web pass — NOT STARTED

- Join by shop QR or `/join/[shopSlug]`.
- Normalize phone numbers to E.164, defaulting to `+263` with configurable shop country.
- Issue pass immediately; initiate WhatsApp verification and expose verification status.
- Render mobile web pass and pass QR.

### 6. Staff scanner and loyalty operations — NOT STARTED

- Scan and confirm stamps, redeem rewards, and undo a specific prior action.
- Show rapid-repeat warning and keep an auditable event history.
- Staff-only phone lookup for lost pass recovery; recovery requires verified customer contact.

### 7. Appointments and messaging foundation — NOT STARTED

- Quick appointment logging and status history.
- Mock messaging provider clearly labeled as simulated.
- Provider interface for WhatsApp/SMS and verified WhatsApp customer flows.

### 8. MVP verification and handoff — NOT STARTED

- Run typecheck, lint, and build; fix issues.
- Document setup, known integration requirements, and demo workflow.

## Later product milestones

1. Production WhatsApp onboarding, verification templates, appointment reminders, inbound reply handling, and delivery tracking.
2. Service-cycle win-back automation and referral reward lifecycle.
3. Apple Wallet and Google Wallet passes.
4. Shop reporting, multi-branch support, and additional local payment/renewal automation based on validated provider support.
