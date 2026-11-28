# EVENTLY — Production Backend & Telegram Integration Kit (Uzbekistan)

## Included Files
1. `supabase_schema.sql`: Complete PostgreSQL schema with Uzbekistan legal statuses (`YaTT`, `IP`, `OOO`), Model A & Model B tables, atomic double-booking prevention trigger (`trg_prevent_double_booking`), and strict Row-Level Security (RLS) policies.
2. `telegram_webhook_route.ts`: Next.js App Router API route (`/api/telegram/webhook`) verifying `X-Telegram-Bot-Api-Secret-Token` and handling one-tap vendor quote approvals and *to'yxona* visit confirmations.
3. `eventlyApi.ts`: TypeScript client helpers for RFQ creation and atomic inventory locking.

## Quick Setup
1. Create a free project at **supabase.com** and paste `supabase_schema.sql` into the SQL Editor.
2. Create a Telegram bot via `@BotFather` (`@EventlyUzBot`) and copy `TELEGRAM_BOT_TOKEN`.
3. Set webhook:
   `curl -X POST "https://api.telegram.org/bot<TOKEN>/setWebhook" -d "url=https://your-domain.uz/api/telegram/webhook&secret_token=<YOUR_SECRET>"`
