import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export async function GET(req: NextRequest) {
  const orgId = req.nextUrl.searchParams.get('orgId');
  const date = req.nextUrl.searchParams.get('date');

  if (!orgId) {
    return NextResponse.json({ error: 'orgId required' }, { status: 400 });
  }

  const { data: services } = await supabaseAdmin
    .from('services')
    .select('id, title, total_stock, base_price_uzs, unit_label')
    .eq('org_id', orgId);

  let query = supabaseAdmin
    .from('quotations_bookings')
    .select('service_id, event_date, requested_qty')
    .eq('org_id', orgId)
    .eq('status', 'accepted_booked');

  if (date) query = query.eq('event_date', date);
  const { data: bookings } = await query;

  const inventory = (services || []).map((srv) => {
    const bookedQty = (bookings || [])
      .filter((b) => b.service_id === srv.id)
      .reduce((sum, b) => sum + b.requested_qty, 0);

    return {
      ...srv,
      booked_qty: bookedQty,
      available_qty: Math.max(0, srv.total_stock - bookedQty)
    };
  });

  return NextResponse.json({ orgId, date: date || 'all', inventory });
}
