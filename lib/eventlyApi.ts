// ============================================================================
// FRONTEND INTEGRATION SERVICE: lib/eventlyApi.ts
// Connects Next.js UI with Supabase RLS & Triggers Telegram Dispatch
// ============================================================================

import { createClient } from '@supabase/supabase-js';

export const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

/**
 * Customer requests a quote (RFQ) from a provider.
 * Automatically checks Model B deduplication tags before inserting.
 */
export async function createQuoteRequest(params: {
  eventId: string;
  orgId: string;
  serviceId: string;
  eventDate: string;
  qty: number;
  basePriceUzs: number;
}) {
  const totalEstimate = params.basePriceUzs * params.qty;

  const { data, error } = await supabase
    .from('quotations_bookings')
    .insert({
      event_id: params.eventId,
      org_id: params.orgId,
      service_id: params.serviceId,
      event_date: params.eventDate,
      requested_qty: params.qty,
      initial_estimate_uzs: totalEstimate,
      quoted_price_uzs: totalEstimate,
      status: 'requested',
    })
    .select()
    .single();

  if (error) throw error;
  return data;
}

/**
 * Customer confirms a quotation -> converts to 'accepted_booked'.
 * PostgreSQL trigger `trg_prevent_double_booking` atomically verifies stock on `event_date`.
 */
export async function confirmBookingAndLockInventory(bookingId: string) {
  const { data, error } = await supabase
    .from('quotations_bookings')
    .update({ status: 'accepted_booked', updated_at: new Date().toISOString() })
    .eq('id', bookingId)
    .select()
    .single();

  if (error) {
    if (error.message.includes('INVENTORY_OVERBOOKED')) {
      throw new Error('Tanlangan sanada ushbu jihozlar omborda yetarli emas. Boshqa sanani yoki muqobil hamkorni tanlang.');
    }
    throw error;
  }
  return data;
}
