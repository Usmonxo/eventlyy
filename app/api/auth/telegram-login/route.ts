import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import crypto from 'crypto';

const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN!;
const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

/**
 * Verifies Telegram WebApp initData or Telegram Login Widget HMAC-SHA256 hash
 * and returns/creates a Supabase user profile for 1-tap authentication.
 */
export async function POST(req: NextRequest) {
  const { initData, role = 'customer', phoneUz } = await req.json();
  if (!initData) {
    return NextResponse.json({ error: 'Missing Telegram initData' }, { status: 400 });
  }

  const params = new URLSearchParams(initData);
  const hash = params.get('hash');
  params.delete('hash');

  const dataCheckString = Array.from(params.entries())
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([k, v]) => `${k}=${v}`)
    .join('\n');

  const secretKey = crypto.createHmac('sha256', 'WebAppData').update(BOT_TOKEN).digest();
  const computedHash = crypto.createHmac('sha256', secretKey).update(dataCheckString).digest('hex');

  if (computedHash !== hash) {
    return NextResponse.json({ error: 'Invalid Telegram signature' }, { status: 401 });
  }

  const tgUser = JSON.parse(params.get('user') || '{}');
  const { data: existingProfile } = await supabaseAdmin
    .from('profiles')
    .select('*')
    .eq('telegram_chat_id', tgUser.id)
    .maybeSingle();

  if (existingProfile) {
    return NextResponse.json({ ok: true, profile: existingProfile, isNew: false });
  }

  const syntheticEmail = `tg_${tgUser.id}@evently.uz`;
  const { data: authUser, error: authErr } = await supabaseAdmin.auth.admin.createUser({
    email: syntheticEmail,
    email_confirm: true,
    user_metadata: { full_name: `${tgUser.first_name || ''} ${tgUser.last_name || ''}`.trim() }
  });

  if (authErr || !authUser.user) {
    return NextResponse.json({ error: authErr?.message || 'Auth creation failed' }, { status: 500 });
  }

  const { data: profile, error: profErr } = await supabaseAdmin
    .from('profiles')
    .insert({
      id: authUser.user.id,
      full_name: `${tgUser.first_name || 'Foydalanuvchi'} ${tgUser.last_name || ''}`.trim(),
      phone_uz: phoneUz || `+99800${String(tgUser.id).slice(-7)}`,
      telegram_chat_id: tgUser.id,
      telegram_username: tgUser.username || null,
      role
    })
    .select()
    .single();

  if (profErr) {
    return NextResponse.json({ error: profErr.message }, { status: 400 });
  }

  return NextResponse.json({ ok: true, profile, isNew: true });
}
