// ============================================================================
// NEXT.JS APP ROUTER TELEGRAM BOT WEBHOOK: app/api/telegram/webhook/route.ts
// Connects @EventlyUzBot directly to Supabase PostgreSQL for Zero-Login Vendor Actions
// ============================================================================

import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import crypto from 'crypto';

const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN!;
const WEBHOOK_SECRET = process.env.TELEGRAM_WEBHOOK_SECRET!;

// Service role client used strictly inside verified webhook handler
const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

async function sendTelegramMessage(chatId: number | string, text: string, inlineKeyboard?: any) {
  await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      chat_id: chatId,
      text,
      parse_mode: 'HTML',
      reply_markup: inlineKeyboard ? { inline_keyboard: inlineKeyboard } : undefined,
    }),
  });
}

async function answerCallbackQuery(callbackQueryId: string, text: string) {
  await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/answerCallbackQuery`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ callback_query_id: callbackQueryId, text, show_alert: false }),
  });
}

export async function POST(req: NextRequest) {
  // 1. Verify X-Telegram-Bot-Api-Secret-Token header
  const incomingSecret = req.headers.get('x-telegram-bot-api-secret-token') || '';
  if (
    WEBHOOK_SECRET &&
    (incomingSecret.length !== WEBHOOK_SECRET.length ||
      !crypto.timingSafeEqual(Buffer.from(incomingSecret), Buffer.from(WEBHOOK_SECRET)))
  ) {
    return NextResponse.json({ ok: false, error: 'Unauthorized webhook' }, { status: 401 });
  }

  const update = await req.json();

  // 2. Handle Vendor Inline Button Presses (Accept Quote / Reject / Confirm Visit)
  if (update.callback_query) {
    const cq = update.callback_query;
    const chatId = cq.message.chat.id;
    const data: string = cq.data || ''; // Format: "quote_accept:<uuid>" or "visit_confirm:<uuid>"

    if (data.startsWith('quote_accept:')) {
      const bookingId = data.split(':')[1];

      const { data: booking, error } = await supabaseAdmin
        .from('quotations_bookings')
        .update({ status: 'quoted', updated_at: new Date().toISOString() })
        .eq('id', bookingId)
        .select('*, events(title, event_date, profiles(telegram_chat_id))')
        .single();

      if (error || !booking) {
        await answerCallbackQuery(cq.id, 'Xatolik yuz berdi yoki buyurtma topilmadi.');
        return NextResponse.json({ ok: true });
      }

      await answerCallbackQuery(cq.id, 'Taklif mijozga yuborildi!');
      await sendTelegramMessage(
        chatId,
        `✅ <b>Taklif yuborildi!</b>\nTadbir: ${booking.events.title}\nSana: ${booking.events.event_date}\nNarx: <b>${Number(booking.quoted_price_uzs).toLocaleString('ru-RU')} so'm</b>`
      );

      // Notify Customer via Telegram if linked
      const customerChatId = booking.events?.profiles?.telegram_chat_id;
      if (customerChatId) {
        await sendTelegramMessage(
          customerChatId,
          `🎉 <b>Yangi tijorat taklifi keldi!</b>\nTadbir: ${booking.events.title}\nTasdiqlangan narx: <b>${Number(booking.quoted_price_uzs).toLocaleString('ru-RU')} so'm</b>\n\nEVENTLY ilovasiga kirib bronni tasdiqlashingiz mumkin.`
        );
      }
    }

    if (data.startsWith('visit_confirm:')) {
      const visitId = data.split(':')[1];
      const { data: visit } = await supabaseAdmin
        .from('venue_visits')
        .update({ status: 'confirmed' })
        .eq('id', visitId)
        .select('*, venues(hall_name), profiles(telegram_chat_id)')
        .single();

      if (visit) {
        await answerCallbackQuery(cq.id, 'Tashrif tasdiqlandi!');
        await sendTelegramMessage(chatId, `🏛 <b>Tashrif tasdiqlandi:</b> ${visit.venues.hall_name}`);
        if (visit.profiles?.telegram_chat_id) {
          await sendTelegramMessage(
            visit.profiles.telegram_chat_id,
            `✅ <b>${visit.venues.hall_name}</b> menejeri sizning tashrifingizni tasdiqladi!`
          );
        }
      }
    }

    return NextResponse.json({ ok: true });
  }

  // 3. Handle /start <link_token> for 1-Tap Account Linking
  if (update.message?.text) {
    const chatId = update.message.chat.id;
    const text: string = update.message.text.trim();

    if (text.startsWith('/start')) {
      const parts = text.split(' ');
      if (parts.length > 1) {
        const profileId = parts[1];
        await supabaseAdmin
          .from('profiles')
          .update({
            telegram_chat_id: chatId,
            telegram_username: update.message.from?.username || null,
          })
          .eq('id', profileId);

        await sendTelegramMessage(
          chatId,
          `🇺🇿 <b>EVENTLY ekotizimiga xush kelibsiz!</b>\nHisobingiz muvaffaqiyatli ulandi. Endi barcha yangi buyurtmalar, takliflar va to'yxona tashriflarini shu yerda 1 tugma bilan boshqarishingiz mumkin.`
        );
      } else {
        await sendTelegramMessage(
          chatId,
          `Assalomu alaykum! <b>@EventlyUzBot</b> ga xush kelibsiz.\nHisobingizni ulash uchun EVENTLY saytidagi "Telegramni ulash" tugmasini bosing.`
        );
      }
    }
  }

  return NextResponse.json({ ok: true });
}
