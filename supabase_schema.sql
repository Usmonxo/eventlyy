-- ============================================================================
-- EVENTLY UZBEKISTAN — PRODUCTION SUPABASE / POSTGRESQL SCHEMA (2026)
-- Multi-Tenant Event Marketplace, To'yxona SaaS & Inventory Locking Engine
-- ============================================================================

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. ENUMS & DOMAIN TYPES
CREATE TYPE user_role AS ENUM ('customer', 'vendor_owner', 'vendor_staff', 'platform_admin');
CREATE TYPE legal_status_uz AS ENUM ('yatt_self_employed', 'ip_individual_entrepreneur', 'ooo_llc', 'unverified');
CREATE TYPE provider_category AS ENUM ('toyxona', 'equipment_rental', 'catering', 'decoration', 'media_photo_video', 'entertainment_dj', 'event_planner');
CREATE TYPE event_model AS ENUM ('model_a_independent', 'model_b_toyxona');
CREATE TYPE quote_status AS ENUM ('requested', 'quoted', 'accepted_booked', 'rejected', 'cancelled_conflict');
CREATE TYPE visit_status AS ENUM ('requested', 'confirmed', 'completed', 'cancelled');

-- 2. PROFILES (Linked to Supabase Auth)
CREATE TABLE public.profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    full_name TEXT NOT NULL,
    phone_uz TEXT UNIQUE NOT NULL, -- +998XXXXXXXXX
    telegram_chat_id BIGINT UNIQUE,
    telegram_username TEXT,
    role user_role NOT NULL DEFAULT 'customer',
    preferred_lang TEXT NOT NULL DEFAULT 'uz' CHECK (preferred_lang IN ('uz', 'ru', 'en')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. ORGANIZATIONS / PROVIDERS (Multi-Tenant Root)
CREATE TABLE public.organizations (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    owner_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE RESTRICT,
    name TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    category provider_category NOT NULL,
    legal_status legal_status_uz NOT NULL DEFAULT 'yatt_self_employed',
    inn_stir TEXT, -- Uzbekistan Tax ID (STIR)
    region TEXT NOT NULL DEFAULT 'Toshkent shahri',
    district TEXT,
    address TEXT,
    latitude DOUBLE PRECISION,
    longitude DOUBLE PRECISION,
    description TEXT,
    is_verified BOOLEAN NOT NULL DEFAULT FALSE,
    subscription_tier TEXT NOT NULL DEFAULT 'freemium_yatt',
    rating_avg NUMERIC(3,2) NOT NULL DEFAULT 5.00,
    reviews_count INT NOT NULL DEFAULT 0,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 4. ORGANIZATION STAFF & RBAC
CREATE TABLE public.organization_members (
    org_id UUID NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    staff_role TEXT NOT NULL DEFAULT 'manager', -- manager, driver, coordinator
    PRIMARY KEY (org_id, user_id)
);

-- 5. VENUES (TO'YXONALAR — Model B)
CREATE TABLE public.venues (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    org_id UUID NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
    hall_name TEXT NOT NULL,
    max_capacity INT NOT NULL,
    min_capacity INT NOT NULL DEFAULT 50,
    base_price_per_guest_uzs BIGINT NOT NULL,
    included_facilities JSONB NOT NULL DEFAULT '{"chairs": true, "tables": true, "basic_sound": true, "stage": true}'::jsonb,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE public.venue_packages (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    venue_id UUID NOT NULL REFERENCES public.venues(id) ON DELETE CASCADE,
    package_name TEXT NOT NULL,
    price_per_guest_uzs BIGINT NOT NULL,
    included_items TEXT[] NOT NULL,
    menu_summary TEXT,
    is_active BOOLEAN NOT NULL DEFAULT TRUE
);

-- 6. SERVICES & RENTAL INVENTORY (Model A & Add-ons)
CREATE TABLE public.services (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    org_id UUID NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    category provider_category NOT NULL,
    unit_label TEXT NOT NULL DEFAULT 'dona', -- dona, kun, mehmon, paket
    base_price_uzs BIGINT NOT NULL,
    is_trackable_inventory BOOLEAN NOT NULL DEFAULT FALSE,
    total_stock INT NOT NULL DEFAULT 1,
    dedup_tag TEXT, -- e.g. 'chairs', 'sound_system', 'tables' for Model B smart deduplication
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 7. CUSTOMER EVENTS
CREATE TABLE public.events (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    customer_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    event_type TEXT NOT NULL DEFAULT 'Toy',
    model event_model NOT NULL DEFAULT 'model_a_independent',
    event_date DATE NOT NULL,
    guest_count INT NOT NULL DEFAULT 250,
    planned_budget_uzs BIGINT NOT NULL DEFAULT 100000000,
    location_address TEXT,
    selected_venue_package_id UUID REFERENCES public.venue_packages(id) ON DELETE SET NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 8. QUOTATIONS & BOOKINGS (The Integration Core)
CREATE TABLE public.quotations_bookings (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    event_id UUID NOT NULL REFERENCES public.events(id) ON DELETE CASCADE,
    org_id UUID NOT NULL REFERENCES public.organizations(id) ON DELETE RESTRICT,
    service_id UUID REFERENCES public.services(id) ON DELETE SET NULL,
    venue_package_id UUID REFERENCES public.venue_packages(id) ON DELETE SET NULL,
    requested_qty INT NOT NULL DEFAULT 1,
    event_date DATE NOT NULL,
    initial_estimate_uzs BIGINT NOT NULL,
    quoted_price_uzs BIGINT NOT NULL,
    deposit_paid_uzs BIGINT NOT NULL DEFAULT 0,
    status quote_status NOT NULL DEFAULT 'requested',
    vendor_notes TEXT,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 9. PHYSICAL VENUE VISITS (Crucial for Uzbekistan To'yxonalar)
CREATE TABLE public.venue_visits (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    event_id UUID NOT NULL REFERENCES public.events(id) ON DELETE CASCADE,
    venue_id UUID NOT NULL REFERENCES public.venues(id) ON DELETE CASCADE,
    customer_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    scheduled_at TIMESTAMPTZ NOT NULL,
    status visit_status NOT NULL DEFAULT 'requested',
    manager_notes TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 10. DELIVERY & LOGISTICS TASKS
CREATE TABLE public.deliveries (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    booking_id UUID NOT NULL REFERENCES public.quotations_bookings(id) ON DELETE CASCADE,
    org_id UUID NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
    driver_name TEXT,
    driver_phone TEXT,
    vehicle_plate TEXT,
    delivery_time TIMESTAMPTZ,
    pickup_time TIMESTAMPTZ,
    status TEXT NOT NULL DEFAULT 'scheduled'
);

-- 11. VERIFIED REVIEWS
CREATE TABLE public.reviews (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    booking_id UUID UNIQUE NOT NULL REFERENCES public.quotations_bookings(id) ON DELETE CASCADE,
    org_id UUID NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
    customer_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    rating INT NOT NULL CHECK (rating BETWEEN 1 AND 5),
    comment TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================================
-- INVENTORY OVERLAP LOCKING TRIGGER (PREVENTS DOUBLE BOOKINGS)
-- ============================================================================
CREATE OR REPLACE FUNCTION check_inventory_availability()
RETURNS TRIGGER AS $$
DECLARE
    v_total_stock INT;
    v_is_trackable BOOLEAN;
    v_already_booked INT;
BEGIN
    IF NEW.status = 'accepted_booked' AND NEW.service_id IS NOT NULL THEN
        SELECT total_stock, is_trackable_inventory
        INTO v_total_stock, v_is_trackable
        FROM public.services
        WHERE id = NEW.service_id
        FOR UPDATE;

        IF v_is_trackable THEN
            SELECT COALESCE(SUM(requested_qty), 0)
            INTO v_already_booked
            FROM public.quotations_bookings
            WHERE service_id = NEW.service_id
              AND event_date = NEW.event_date
              AND status = 'accepted_booked'
              AND id <> NEW.id;

            IF (v_already_booked + NEW.requested_qty) > v_total_stock THEN
                RAISE EXCEPTION 'INVENTORY_OVERBOOKED: Only % units remaining for % on %',
                    (v_total_stock - v_already_booked), NEW.service_id, NEW.event_date;
            END IF;
        END IF;
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_prevent_double_booking
BEFORE INSERT OR UPDATE ON public.quotations_bookings
FOR EACH ROW EXECUTE FUNCTION check_inventory_availability();

-- ============================================================================
-- ROW-LEVEL SECURITY (STRICT MULTI-TENANT ISOLATION)
-- ============================================================================
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.organizations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.services ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.events ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.quotations_bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.venue_visits ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.deliveries ENABLE ROW LEVEL SECURITY;

-- Helper function: check if current auth user belongs to an organization
CREATE OR REPLACE FUNCTION public.is_org_member(p_org_id UUID)
RETURNS BOOLEAN AS $$
BEGIN
    RETURN EXISTS (
        SELECT 1 FROM public.organizations o
        WHERE o.id = p_org_id AND o.owner_id = auth.uid()
        UNION
        SELECT 1 FROM public.organization_members m
        WHERE m.org_id = p_org_id AND m.user_id = auth.uid()
    );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Public marketplace read access for organizations & services
CREATE POLICY "Public can view organizations" ON public.organizations
    FOR SELECT TO anon, authenticated USING (true);

CREATE POLICY "Owners manage their organization" ON public.organizations
    FOR ALL TO authenticated
    USING (auth.uid() IS NOT NULL AND owner_id = auth.uid())
    WITH CHECK (auth.uid() IS NOT NULL AND owner_id = auth.uid());

CREATE POLICY "Public can view services" ON public.services
    FOR SELECT TO anon, authenticated USING (true);

CREATE POLICY "Org members manage their services" ON public.services
    FOR ALL TO authenticated
    USING (auth.uid() IS NOT NULL AND public.is_org_member(org_id))
    WITH CHECK (auth.uid() IS NOT NULL AND public.is_org_member(org_id));

-- Customers only see their own events
CREATE POLICY "Customers manage own events" ON public.events
    FOR ALL TO authenticated
    USING (auth.uid() IS NOT NULL AND customer_id = auth.uid())
    WITH CHECK (auth.uid() IS NOT NULL AND customer_id = auth.uid());

-- Quotations & Bookings: isolated between the specific customer AND the specific vendor org
CREATE POLICY "Customer or target vendor can view booking" ON public.quotations_bookings
    FOR SELECT TO authenticated
    USING (
        auth.uid() IS NOT NULL AND (
            public.is_org_member(org_id)
            OR EXISTS (SELECT 1 FROM public.events e WHERE e.id = event_id AND e.customer_id = auth.uid())
        )
    );

CREATE POLICY "Customer or target vendor can update booking" ON public.quotations_bookings
    FOR UPDATE TO authenticated
    USING (
        auth.uid() IS NOT NULL AND (
            public.is_org_member(org_id)
            OR EXISTS (SELECT 1 FROM public.events e WHERE e.id = event_id AND e.customer_id = auth.uid())
        )
    );

-- Deliveries: strictly private to the vendor organization
CREATE POLICY "Only vendor org sees deliveries" ON public.deliveries
    FOR ALL TO authenticated
    USING (auth.uid() IS NOT NULL AND public.is_org_member(org_id))
    WITH CHECK (auth.uid() IS NOT NULL AND public.is_org_member(org_id));
