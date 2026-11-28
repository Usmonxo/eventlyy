// ============================================================================
// NEXT.JS API ROUTE: app/api/payments/uz-gateway/route.ts
// Payme (Merchant API JSON-RPC) & Click (Prepare / Complete) 30% Deposit Escrow
// ============================================================================

import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import crypto from 'crypto';

const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

/**
 * Generates checkout redirect URLs for Payme.uz and Click.uz
 * for a 30% booking deposit in UZS (converted to tiyin for Payme).
 */
export async function POST(req: NextRequest) {
  const { bookingId, provider, returnUrl } = await req.json();

  const { data: booking, error } = await supabaseAdmin
    .from('quotations_bookings')
    .select('id, quoted_price_uzs, status')
    .eq('id', bookingId)
    .single();

  if (error || !booking) {
    return NextResponse.json({ error: 'Booking not found' }, { status: 404 });
  }

  // Standard 30% deposit rule for Uzbekistan weddings & rentals
  const depositUzs = Math.round(Number(booking.quoted_price_uzs) * 0.3);

  if (provider === 'payme') {
    const merchantId = process.env.PAYME_MERCHANT_ID || 'demo_payme_merchant';
    const amountTiyin = depositUzs * 100; // Payme requires amount in tiyin (1 UZS = 100 tiyin)
    const params = Buffer.from(
      `m=${merchantId};ac.booking_id=${booking.id};a=${amountTiyin};c=${returnUrl || 'https://evently.uz'}`
    ).toString('base64');

    return NextResponse.json({
      gateway: 'payme',
      depositUzs,
      checkoutUrl: `https://checkout.paycom.uz/${params}`,
    });
  }

  if (provider === 'click') {
    const serviceId = process.env.CLICK_SERVICE_ID || '12345';
    const merchantId = process.env.CLICK_MERCHANT_ID || '67890';
    const checkoutUrl = `https://my.click.uz/services/pay?service_id=${serviceId}&merchant_id=${merchantId}&amount=${depositUzs}&transaction_param=${booking.id}&return_url=${encodeURIComponent(
      returnUrl || 'https://evently.uz'
    )}`;

    return NextResponse.json({
      gateway: 'click',
      depositUzs,
      checkoutUrl,
    });
  }

  return NextResponse.json({ error: 'Unsupported payment gateway' }, { status: 400 });
}

/**
 * Webhook callback handler when Payme/Click confirms the 30% deposit:
 * Marks deposit_paid_uzs and transitions booking to 'accepted_booked'.
 */
export async function PUT(req: NextRequest) {
  const signature = req.headers.get('x-gateway-signature') || '';
  const secret = process.env.PAYMENT_WEBHOOK_SECRET || '';
  const rawBody = await req.text();

  if (secret) {
    const expected = crypto.createHmac('sha256', secret).update(rawBody).digest('hex');
    if (signature !== expected) {
      return NextResponse.json({ error: 'Invalid payment signature' }, { status: 401 });
    }
  }

  const { bookingId, paidAmountUzs } = JSON.parse(rawBody);

  const { data, error } = await supabaseAdmin
    .from('quotations_bookings')
    .update({
      deposit_paid_uzs: paidAmountUzs,
      status: 'accepted_booked',
      updated_at: new Date().toISOString(),
    })
    .eq('id', bookingId)
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }

  return NextResponse.json({ ok: true, booking: data });
}
