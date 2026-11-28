import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

/**
 * Checks if changing an event's date causes inventory conflicts across confirmed bookings.
 * Never silently modifies confirmed bookings — returns conflict report + alternative providers.
 */
export async function POST(req: NextRequest) {
  const { eventId, newDate } = await req.json();

  const { data: confirmedBookings, error } = await supabaseAdmin
    .from('quotations_bookings')
    .select('*, services(id, title, category, total_stock, is_trackable_inventory), organizations(name)')
    .eq('event_id', eventId)
    .eq('status', 'accepted_booked');

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }

  const conflicts: any[] = [];
  const safeBookings: any[] = [];

  for (const booking of confirmedBookings || []) {
    if (!booking.services?.is_trackable_inventory) {
      safeBookings.push(booking);
      continue;
    }

    const { data: overlapping } = await supabaseAdmin
      .from('quotations_bookings')
      .select('requested_qty')
      .eq('service_id', booking.service_id)
      .eq('event_date', newDate)
      .eq('status', 'accepted_booked')
      .neq('id', booking.id);

    const usedOnNewDate = (overlapping || []).reduce((sum, r) => sum + r.requested_qty, 0);
    const remaining = booking.services.total_stock - usedOnNewDate;

    if (remaining < booking.requested_qty) {
      const { data: alternatives } = await supabaseAdmin
        .from('services')
        .select('id, title, base_price_uzs, total_stock, organizations(id, name, rating_avg)')
        .eq('category', booking.services.category)
        .gte('total_stock', booking.requested_qty)
        .neq('id', booking.service_id)
        .limit(3);

      conflicts.push({
        bookingId: booking.id,
        providerName: booking.organizations?.name,
        serviceTitle: booking.services.title,
        requestedQty: booking.requested_qty,
        availableOnNewDate: Math.max(0, remaining),
        alternatives: alternatives || []
      });
    } else {
      safeBookings.push(booking);
    }
  }

  if (conflicts.length === 0) {
    await supabaseAdmin.from('events').update({ event_date: newDate }).eq('id', eventId);
    await supabaseAdmin
      .from('quotations_bookings')
      .update({ event_date: newDate })
      .eq('event_id', eventId)
      .eq('status', 'accepted_booked');
  }

  return NextResponse.json({
    canAutoMove: conflicts.length === 0,
    newDate,
    conflicts,
    safeCount: safeBookings.length
  });
}
