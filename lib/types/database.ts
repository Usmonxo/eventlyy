export type UserRole = 'customer' | 'vendor_owner' | 'vendor_staff' | 'platform_admin';
export type LegalStatusUz = 'yatt_self_employed' | 'ip_individual_entrepreneur' | 'ooo_llc' | 'unverified';
export type ProviderCategory = 'toyxona' | 'equipment_rental' | 'catering' | 'decoration' | 'media_photo_video' | 'entertainment_dj' | 'event_planner';
export type EventModel = 'model_a_independent' | 'model_b_toyxona';
export type QuoteStatus = 'requested' | 'quoted' | 'accepted_booked' | 'rejected' | 'cancelled_conflict';
export type VisitStatus = 'requested' | 'confirmed' | 'completed' | 'cancelled';

export interface Profile {
  id: string;
  full_name: string;
  phone_uz: string;
  telegram_chat_id: number | null;
  telegram_username: string | null;
  role: UserRole;
  preferred_lang: 'uz' | 'ru' | 'en';
}

export interface Organization {
  id: string;
  owner_id: string;
  name: string;
  slug: string;
  category: ProviderCategory;
  legal_status: LegalStatusUz;
  inn_stir: string | null;
  region: string;
  district: string | null;
  address: string | null;
  description: string | null;
  is_verified: boolean;
  subscription_tier: string;
  rating_avg: number;
  reviews_count: number;
}

export interface ServiceItem {
  id: string;
  org_id: string;
  title: string;
  category: ProviderCategory;
  unit_label: string;
  base_price_uzs: number;
  is_trackable_inventory: boolean;
  total_stock: number;
  dedup_tag: string | null;
}

export interface EventRecord {
  id: string;
  customer_id: string;
  title: string;
  event_type: string;
  model: EventModel;
  event_date: string;
  guest_count: number;
  planned_budget_uzs: number;
  location_address: string | null;
  selected_venue_package_id: string | null;
}

export interface QuotationBooking {
  id: string;
  event_id: string;
  org_id: string;
  service_id: string | null;
  venue_package_id: string | null;
  requested_qty: number;
  event_date: string;
  initial_estimate_uzs: number;
  quoted_price_uzs: number;
  deposit_paid_uzs: number;
  status: QuoteStatus;
  vendor_notes: string | null;
}
