# EVENTLY Full-Stack Starter (Next.js 15 + Supabase Real-Time + Telegram Mini App)

Combine this starter with `evently_backend_kit.zip` (which contains `supabase_schema.sql`, `app/api/telegram/webhook/route.ts`, and `lib/eventlyApi.ts`) to run the complete production application:

1. Unzip both archives into the same folder (`evently-app/`).
2. Run `npm install`.
3. Copy `.env.example` to `.env.local` and paste your Supabase & `@EventlyUzBot` credentials.
4. Execute `supabase_schema.sql` in your Supabase SQL Editor.
5. Run `npm run dev` or push to GitHub and import into **Vercel** for your live `.vercel.app` / `.uz` domain.
