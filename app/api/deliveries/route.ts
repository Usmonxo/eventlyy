import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export async function GET(req: NextRequest) {
  const orgId = req.nextUrl.searchParams.get('orgId');
  const { data, error } = await supabaseAdmin
    .from('deliveries')
    .select('*, quotations_bookings(event_date, requested_qty, events(title, location_address))')
    .eq('org_id', orgId)
    .order('delivery_time', { ascending: true });

  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json({ deliveries: data });
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { data, error } = await supabaseAdmin
    .from('deliveries')
    .insert({
      booking_id: body.bookingId,
      org_id: body.orgId,
      driver_name: body.driverName,
      driver_phone: body.driverPhone,
      vehicle_plate: body.vehiclePlate,
      delivery_time: body.deliveryTime,
      pickup_time: body.pickupTime,
      status: 'assigned'
    })
    .select()
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json({ delivery: data });
}
