-- ============================================================
-- FARMHOUR MICROGREENS — SUPABASE COMPLETE SCHEMA v1.0
-- ============================================================

-- Enable PostGIS for geospatial route optimization
CREATE EXTENSION IF NOT EXISTS postgis;
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ─────────────────────────────────────────────
-- TABLE: products (CMS-managed product catalog)
-- ─────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.products (
  id            UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  slug          TEXT UNIQUE NOT NULL,
  name          TEXT NOT NULL,
  description   TEXT,
  price_inr     INTEGER NOT NULL,          -- in paise (₹149 = 14900)
  size_label    TEXT NOT NULL,             -- '50g', '100g'
  stock_grams   INTEGER DEFAULT 0,         -- live inventory tracking
  image_url     TEXT,
  tag           TEXT,                      -- 'Top Nutrient', 'Spicy Punch'
  is_active     BOOLEAN DEFAULT TRUE,
  sort_order    INTEGER DEFAULT 0,
  created_at    TIMESTAMPTZ DEFAULT NOW(),
  updated_at    TIMESTAMPTZ DEFAULT NOW()
);

-- ─────────────────────────────────────────────
-- TABLE: profiles (extends Supabase auth.users)
-- ─────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.profiles (
  id            UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name     TEXT,
  phone         TEXT UNIQUE,
  email         TEXT,
  address_line1 TEXT,
  address_line2 TEXT,
  city          TEXT DEFAULT 'Nellore',
  pincode       TEXT,
  lat           FLOAT,                     -- geocoded coordinates
  lng           FLOAT,
  role          TEXT DEFAULT 'customer' CHECK (role IN ('customer', 'admin', 'delivery_partner')),
  created_at    TIMESTAMPTZ DEFAULT NOW(),
  updated_at    TIMESTAMPTZ DEFAULT NOW()
);

-- ─────────────────────────────────────────────
-- TABLE: delivery_partners
-- ─────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.delivery_partners (
  id                UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  profile_id        UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  partner_name      TEXT NOT NULL,
  phone             TEXT NOT NULL,
  vehicle_type      TEXT DEFAULT 'bike' CHECK (vehicle_type IN ('bike', 'cycle', 'auto')),
  zone              TEXT NOT NULL CHECK (zone IN ('nellore', 'kavali')),
  max_deliveries    INTEGER DEFAULT 20,    -- per run capacity
  is_active         BOOLEAN DEFAULT TRUE,
  is_available      BOOLEAN DEFAULT TRUE,  -- real-time availability
  current_lat       FLOAT,                 -- live location
  current_lng       FLOAT,
  last_seen         TIMESTAMPTZ,
  total_deliveries  INTEGER DEFAULT 0,
  rating            FLOAT DEFAULT 5.0,
  created_at        TIMESTAMPTZ DEFAULT NOW()
);

-- ─────────────────────────────────────────────
-- TABLE: orders
-- ─────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.orders (
  id                UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  order_number      TEXT UNIQUE NOT NULL,  -- 'FH-2026-00001'
  customer_id       UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  status            TEXT DEFAULT 'pending' CHECK (status IN (
                      'pending', 'confirmed', 'preparing', 
                      'assigned', 'out_for_delivery', 'delivered', 
                      'failed', 'cancelled', 'refunded'
                    )),
  order_type        TEXT DEFAULT 'one_time' CHECK (order_type IN ('one_time', 'subscription')),
  subtotal_paise    INTEGER NOT NULL,
  discount_paise    INTEGER DEFAULT 0,
  delivery_fee_paise INTEGER DEFAULT 0,
  total_paise       INTEGER NOT NULL,
  
  -- Delivery address snapshot
  delivery_name     TEXT,
  delivery_phone    TEXT,
  delivery_address  TEXT,
  delivery_city     TEXT,
  delivery_pincode  TEXT,
  delivery_lat      FLOAT,
  delivery_lng      FLOAT,
  delivery_zone     TEXT CHECK (delivery_zone IN ('nellore', 'kavali')),

  -- Payment
  payment_method    TEXT CHECK (payment_method IN ('razorpay', 'cod', 'wallet')),
  payment_status    TEXT DEFAULT 'pending' CHECK (payment_status IN ('pending', 'paid', 'failed', 'refunded')),
  razorpay_order_id TEXT,
  razorpay_payment_id TEXT,
  
  -- Scheduling
  scheduled_delivery_date DATE,
  scheduled_delivery_slot TEXT DEFAULT 'morning' CHECK (scheduled_delivery_slot IN ('morning', 'evening')),
  
  -- Tracking
  assigned_partner_id UUID REFERENCES public.delivery_partners(id) ON DELETE SET NULL,
  delivery_run_id   UUID,                  -- groups orders into a single run
  sequence_in_run   INTEGER,              -- stop number in route
  delivered_at      TIMESTAMPTZ,
  delivery_photo_url TEXT,
  delivery_notes    TEXT,
  
  -- Meta
  special_instructions TEXT,
  created_at        TIMESTAMPTZ DEFAULT NOW(),
  updated_at        TIMESTAMPTZ DEFAULT NOW()
);

-- ─────────────────────────────────────────────
-- TABLE: order_items
-- ─────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.order_items (
  id          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  order_id    UUID REFERENCES public.orders(id) ON DELETE CASCADE,
  product_id  UUID REFERENCES public.products(id) ON DELETE SET NULL,
  product_name TEXT NOT NULL,            -- snapshot at time of order
  quantity    INTEGER NOT NULL,
  unit_price_paise INTEGER NOT NULL,
  total_price_paise INTEGER NOT NULL
);

-- ─────────────────────────────────────────────
-- TABLE: subscriptions
-- ─────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.subscriptions (
  id                UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  customer_id       UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
  plan_id           TEXT NOT NULL,         -- 'essential', 'premium'
  plan_name         TEXT NOT NULL,
  price_paise       INTEGER NOT NULL,
  deliveries_per_month INTEGER NOT NULL,
  
  status            TEXT DEFAULT 'active' CHECK (status IN (
                      'pending_payment', 'active', 'paused', 
                      'cancelled', 'expired'
                    )),
  
  -- Billing cycle
  current_period_start DATE,
  current_period_end   DATE,
  next_billing_date    DATE,
  
  -- Delivery preference
  delivery_days     TEXT[] DEFAULT ARRAY['tuesday', 'friday'],
  preferred_slot    TEXT DEFAULT 'morning',
  
  -- Rotation
  current_rotation_index INTEGER DEFAULT 0,  -- which product variety this week
  
  -- Payment
  razorpay_subscription_id TEXT,
  
  -- Counts
  deliveries_remaining INTEGER,
  total_deliveries_made INTEGER DEFAULT 0,
  
  created_at        TIMESTAMPTZ DEFAULT NOW(),
  updated_at        TIMESTAMPTZ DEFAULT NOW()
);

-- ─────────────────────────────────────────────
-- TABLE: delivery_runs (groups orders into optimized routes)
-- ─────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.delivery_runs (
  id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  run_date        DATE NOT NULL,
  zone            TEXT NOT NULL CHECK (zone IN ('nellore', 'kavali')),
  slot            TEXT NOT NULL CHECK (slot IN ('morning', 'evening')),
  partner_id      UUID REFERENCES public.delivery_partners(id) ON DELETE SET NULL,
  status          TEXT DEFAULT 'pending' CHECK (status IN (
                    'pending', 'assigned', 'in_progress', 'completed', 'failed'
                  )),
  
  -- Route data (computed by optimization algorithm)
  total_stops     INTEGER DEFAULT 0,
  total_distance_km FLOAT,
  estimated_duration_min INTEGER,
  optimized_route JSONB,                  -- ordered array of {order_id, lat, lng, address}
  
  started_at      TIMESTAMPTZ,
  completed_at    TIMESTAMPTZ,
  created_at      TIMESTAMPTZ DEFAULT NOW()
);

-- ─────────────────────────────────────────────
-- TABLE: feedback (reviews & ratings)
-- ─────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.feedback (
  id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  order_id        UUID REFERENCES public.orders(id) ON DELETE CASCADE,
  customer_id     UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
  product_rating  INTEGER CHECK (product_rating BETWEEN 1 AND 5),
  delivery_rating INTEGER CHECK (delivery_rating BETWEEN 1 AND 5),
  comment         TEXT,
  is_published    BOOLEAN DEFAULT FALSE, -- admin moderates before showing
  created_at      TIMESTAMPTZ DEFAULT NOW()
);

-- ─────────────────────────────────────────────
-- INDEXES for performance
-- ─────────────────────────────────────────────
CREATE INDEX IF NOT EXISTS idx_orders_customer ON public.orders(customer_id);
CREATE INDEX IF NOT EXISTS idx_orders_status ON public.orders(status);
CREATE INDEX IF NOT EXISTS idx_orders_delivery_date ON public.orders(scheduled_delivery_date);
CREATE INDEX IF NOT EXISTS idx_orders_partner ON public.orders(assigned_partner_id);
CREATE INDEX IF NOT EXISTS idx_order_items_order ON public.order_items(order_id);
CREATE INDEX IF NOT EXISTS idx_subscriptions_customer ON public.subscriptions(customer_id);
CREATE INDEX IF NOT EXISTS idx_delivery_runs_date_zone ON public.delivery_runs(run_date, zone);
CREATE INDEX IF NOT EXISTS idx_feedback_order ON public.feedback(order_id);

-- ─────────────────────────────────────────────
-- AUTO-UPDATE updated_at TRIGGER FUNCTION
-- ─────────────────────────────────────────────
CREATE OR REPLACE FUNCTION public.update_updated_at()
RETURNS TRIGGER AS $$
BEGIN NEW.updated_at = NOW(); RETURN NEW; END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_products_updated BEFORE UPDATE ON public.products FOR EACH ROW EXECUTE FUNCTION public.update_updated_at();
CREATE TRIGGER trg_profiles_updated BEFORE UPDATE ON public.profiles FOR EACH ROW EXECUTE FUNCTION public.update_updated_at();
CREATE TRIGGER trg_orders_updated BEFORE UPDATE ON public.orders FOR EACH ROW EXECUTE FUNCTION public.update_updated_at();
CREATE TRIGGER trg_subscriptions_updated BEFORE UPDATE ON public.subscriptions FOR EACH ROW EXECUTE FUNCTION public.update_updated_at();

-- ─────────────────────────────────────────────
-- ORDER NUMBER GENERATOR SEQUENCE AND TRIGGER
-- ─────────────────────────────────────────────
CREATE SEQUENCE IF NOT EXISTS public.order_number_seq START 1;
CREATE OR REPLACE FUNCTION public.generate_order_number()
RETURNS TRIGGER AS $$
BEGIN
  NEW.order_number := 'FH-' || TO_CHAR(NOW(), 'YYYY') || '-' || LPAD(nextval('public.order_number_seq')::TEXT, 5, '0');
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_order_number BEFORE INSERT ON public.orders FOR EACH ROW EXECUTE FUNCTION public.generate_order_number();

-- ─────────────────────────────────────────────
-- ROW LEVEL SECURITY AND POLICIES
-- ─────────────────────────────────────────────
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.order_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.subscriptions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.feedback ENABLE ROW LEVEL SECURITY;

-- Drop existing policies if any
DROP POLICY IF EXISTS "profiles_self" ON public.profiles;
DROP POLICY IF EXISTS "orders_customer_view" ON public.orders;
DROP POLICY IF EXISTS "orders_customer_insert" ON public.orders;
DROP POLICY IF EXISTS "order_items_view" ON public.order_items;
DROP POLICY IF EXISTS "subscriptions_self" ON public.subscriptions;
DROP POLICY IF EXISTS "feedback_public_read" ON public.feedback;
DROP POLICY IF EXISTS "feedback_insert" ON public.feedback;

-- Create fresh RLS policies
CREATE POLICY "profiles_self" ON public.profiles FOR ALL USING (auth.uid() = id);
CREATE POLICY "orders_customer_view" ON public.orders FOR SELECT USING (auth.uid() = customer_id);
CREATE POLICY "orders_customer_insert" ON public.orders FOR INSERT WITH CHECK (auth.uid() = customer_id);
CREATE POLICY "order_items_view" ON public.order_items FOR SELECT USING (order_id IN (SELECT id FROM public.orders WHERE customer_id = auth.uid()));
CREATE POLICY "subscriptions_self" ON public.subscriptions FOR ALL USING (auth.uid() = customer_id);
CREATE POLICY "feedback_public_read" ON public.feedback FOR SELECT USING (is_published = TRUE OR auth.uid() = customer_id);
CREATE POLICY "feedback_insert" ON public.feedback FOR INSERT WITH CHECK (auth.uid() = customer_id);

-- ─────────────────────────────────────────────
-- TRG: CREATE PROFILE ON AUTH SIGNUP
-- ─────────────────────────────────────────────
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name, email, phone, role)
  VALUES (
    NEW.id,
    NEW.raw_user_meta_data->>'full_name',
    NEW.email,
    NEW.phone,
    COALESCE(NEW.raw_user_meta_data->>'role', 'customer')
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();
