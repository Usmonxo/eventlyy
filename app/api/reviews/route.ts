import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export async function POST(req: NextRequest) {
  const { bookingId, customerId, rating, comment } = await req.json();

  const { data: booking } = await supabaseAdmin
    .from('quotations_bookings')
    .select('id, org_id, status')
    .eq('id', bookingId)
    .single();

  if (!booking || booking.status !== 'accepted_booked') {
    return NextResponse.json(
      { error: 'Faqat tasdiqlangan va yakunlangan bronlar uchun sharh qoldirish mumkin.' },
      { status: 403 }
    );
  }

  const { data: review, error } = await supabaseAdmin
    .from('reviews')
    .insert({
      booking_id: bookingId,
      org_id: booking.org_id,
      customer_id: customerId,
      rating,
      comment
    })
    .select()
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json({ ok: true, review });
}
