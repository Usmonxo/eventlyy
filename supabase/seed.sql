-- ============================================================================
-- EVENTLY UZBEKISTAN — REALISTIC PRODUCTION SEED DATA (TASHKENT & SAMARKAND)
-- ============================================================================
-- Note: Run after creating test auth users or replace UUIDs with real auth.users IDs.

INSERT INTO public.profiles (id, full_name, phone_uz, role, preferred_lang)
VALUES
  ('00000000-0000-0000-0000-000000000001', 'Azizbek Karimov', '+998901112233', 'customer', 'uz'),
  ('00000000-0000-0000-0000-000000000002', 'Dilshod Rakhimov (Versal Palace)', '+998902223344', 'vendor_owner', 'uz'),
  ('00000000-0000-0000-0000-000000000003', 'Bobur Tursunov (Tashkent Rent Pro)', '+998903334455', 'vendor_owner', 'uz'),
  ('00000000-0000-0000-0000-000000000004', 'Evently SuperAdmin', '+998909990000', 'platform_admin', 'uz')
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.organizations (id, owner_id, name, slug, category, legal_status, inn_stir, region, district, address, description, is_verified, subscription_tier, rating_avg, reviews_count)
VALUES
  ('aaaa1111-1111-1111-1111-111111111111', '00000000-0000-0000-0000-000000000002', 'Versal Palace Tashkent', 'versal-palace-tashkent', 'toyxona', 'ooo_llc', '305412890', 'Toshkent shahri', 'Yakkasaroy tumani', 'Shota Rustaveli ko''chasi, 45', '500 kishilik hashamatli banket zali, milliy va Yevropa oshxonasi.', TRUE, 'toyxona_pro', 4.92, 148),
  ('bbbb2222-2222-2222-2222-222222222222', '00000000-0000-0000-0000-000000000003', 'Tashkent Rent Pro', 'tashkent-rent-pro', 'equipment_rental', 'ooo_llc', '308991234', 'Toshkent shahri', 'Sergeli tumani', 'Yangi Sergeli ko''chasi, 12', '500 ta Gold Tiffany stul, chodirlar, sahna va ovoz tizimlari ijarasi.', TRUE, 'rental_pro', 4.88, 94)
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.venues (id, org_id, hall_name, max_capacity, min_capacity, base_price_per_guest_uzs, included_facilities)
VALUES
  ('vvvv1111-1111-1111-1111-111111111111', 'aaaa1111-1111-1111-1111-111111111111', 'Versal Grand Hall', 500, 150, 280000, '{"chairs": true, "tables": true, "basic_sound": true, "stage": true}'::jsonb)
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.venue_packages (id, venue_id, package_name, price_per_guest_uzs, included_items, menu_summary)
VALUES
  ('pppp1111-1111-1111-1111-111111111111', 'vvvv1111-1111-1111-1111-111111111111', 'Klassik Saroy Paketi (300 mehmon)', 280000, ARRAY['300 ta stul', '30 ta stol', 'Asosiy sahna dekori', 'Ovoz tizimi'], '2 xil issiq taom, milliy salatlar, non va choy'),
  ('pppp2222-2222-2222-2222-222222222222', 'vvvv1111-1111-1111-1111-111111111111', 'Premium VIP Paketi (450 mehmon)', 390000, ARRAY['Gold Tiffany stullar', 'Jonli gullar dekori', 'LED ekran', 'Fotozona'], '3 xil issiq taom, shirinliklar, mevalar, VIP xizmat')
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.services (id, org_id, title, category, unit_label, base_price_uzs, is_trackable_inventory, total_stock, dedup_tag)
VALUES
  ('11111111-1111-1111-1111-111111111111', 'bbbb2222-2222-2222-2222-222222222222', 'Gold Tiffany Stullar', 'equipment_rental', 'dona', 18000, TRUE, 500, 'chairs'),
  ('22222222-2222-2222-2222-222222222222', 'bbbb2222-2222-2222-2222-222222222222', 'Banket Dumaloq Stol (10 kishilik)', 'equipment_rental', 'dona', 65000, TRUE, 60, 'tables'),
  ('33333333-3333-3333-3333-333333333333', 'bbbb2222-2222-2222-2222-222222222222', 'Hovli Shatyori (10x20m Tent)', 'equipment_rental', 'dona', 3500000, TRUE, 5, 'tent')
ON CONFLICT (id) DO NOTHING;
