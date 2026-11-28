import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

/**
 * Compares selected To'yxona package facilities against requested marketplace services
 * so customers never double-pay for chairs, tables, or sound already included in the hall.
 */
export async function POST(req: NextRequest) {
  const { venueId, serviceIds } = await req.json();

  const { data: venue } = await supabaseAdmin
    .from('venues')
    .select('id, hall_name, included_facilities')
    .eq('id', venueId)
    .single();

  const { data: services } = await supabaseAdmin
    .from('services')
    .select('id, title, dedup_tag, base_price_uzs')
    .in('id', serviceIds || []);

  const included = venue?.included_facilities || {};
  const analysis = (services || []).map((srv) => {
    const isDuplicate =
      (srv.dedup_tag === 'chairs' && included.chairs) ||
      (srv.dedup_tag === 'tables' && included.tables) ||
      (srv.dedup_tag === 'sound_system' && included.basic_sound);

    return {
      serviceId: srv.id,
      title: srv.title,
      isIncludedInVenue: Boolean(isDuplicate),
      warning: isDuplicate
        ? `"${venue?.hall_name}" paketiga kiritilgan — qo'shimcha buyurtma shart emas.`
        : null
    };
  });

  return NextResponse.json({ venueName: venue?.hall_name, items: analysis });
}
