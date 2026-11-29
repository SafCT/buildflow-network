-- ═══════════════════════════════════════════════════════════════
-- BuildFlow Network — Initial Database Schema
-- PostgreSQL + PostGIS via Supabase
-- ═══════════════════════════════════════════════════════════════

-- Enable PostGIS for geospatial matching
CREATE EXTENSION IF NOT EXISTS postgis;
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ── ENUMS ──────────────────────────────────────────────────────

CREATE TYPE company_type AS ENUM (
  'contractor', 'truck_operator', 'supplier', 'recycler', 'developer'
);

CREATE TYPE subscription_tier AS ENUM (
  'starter', 'professional', 'business', 'enterprise'
);

CREATE TYPE listing_type AS ENUM ('supply', 'demand', 'transport');

CREATE TYPE material_category AS ENUM (
  'fill_soil', 'crusher_run', 'sand', 'gravel', 'concrete_rubble',
  'brick_rubble', 'steel', 'timber', 'topsoil', 'clay', 'rock',
  'mixed_rubble', 'other'
);

CREATE TYPE listing_status AS ENUM (
  'active', 'matched', 'booked', 'completed', 'cancelled', 'expired'
);

CREATE TYPE booking_status AS ENUM (
  'pending_payment', 'payment_held', 'confirmed', 'in_transit',
  'delivered', 'disputed', 'completed', 'cancelled'
);

CREATE TYPE agent_type AS ENUM (
  'procurement', 'disposal', 'truck_dispatch', 'recycling_intake', 'developer_planning'
);

CREATE TYPE agent_mode AS ENUM ('alert_only', 'recommend', 'autonomous');

CREATE TYPE user_role AS ENUM ('owner', 'admin', 'site_manager', 'driver', 'viewer');

-- ── COMPANIES ──────────────────────────────────────────────────

CREATE TABLE companies (
  id                    UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name                  TEXT NOT NULL,
  registration_number   TEXT,
  vat_number            TEXT,
  company_type          company_type NOT NULL,
  subscription_tier     subscription_tier NOT NULL DEFAULT 'starter',
  credit_approved       BOOLEAN NOT NULL DEFAULT FALSE,
  credit_limit_rand     NUMERIC(12,2) NOT NULL DEFAULT 0,
  payment_terms_days    INT NOT NULL DEFAULT 0,
  transport_reserve_rand NUMERIC(12,2) NOT NULL DEFAULT 0,
  reputation_score      NUMERIC(3,2) NOT NULL DEFAULT 5.0 CHECK (reputation_score BETWEEN 0 AND 5),
  total_transactions    INT NOT NULL DEFAULT 0,
  verified              BOOLEAN NOT NULL DEFAULT FALSE,
  logo_url              TEXT,
  created_at            TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at            TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE user_profiles (
  id          UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  company_id  UUID REFERENCES companies(id),
  full_name   TEXT NOT NULL,
  role        user_role NOT NULL DEFAULT 'owner',
  phone       TEXT,
  avatar_url  TEXT,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE sites (
  id          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  company_id  UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
  name        TEXT NOT NULL,
  address     TEXT NOT NULL,
  suburb      TEXT NOT NULL,
  city        TEXT NOT NULL DEFAULT 'Cape Town',
  province    TEXT NOT NULL DEFAULT 'Western Cape',
  lat         DOUBLE PRECISION NOT NULL,
  lng         DOUBLE PRECISION NOT NULL,
  geom        GEOMETRY(POINT, 4326),
  active      BOOLEAN NOT NULL DEFAULT TRUE,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE OR REPLACE FUNCTION sync_site_geom()
RETURNS TRIGGER AS $$
BEGIN NEW.geom := ST_SetSRIDST_MakePoint(NEW.lng, NEW.lat), 4326); RETURN NEW; END; $$ LANGUAGE plpgsql;
CREATE TRIGGER trg_site_geom BEFORE INSERT OR UPDATE ON sites FOR EACH ROW EXECUTE FUNCTION sync_site_geom();
CREATE INDEX idx_sites_geom ON sites USING GIST(geom);

CREATE TABLE listings (
  id                   UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  company_id           UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
  site_id              UUID NOT NULL REFERENCES sites(id),
  listing_type         listing_type NOT NULL,
  title                TEXT NOT NULL,
  material_category    material_category NOT NULL,
  material_description TEXT,
  volume_m3            NUMERIC(10,2) NOT NULL,
  price_per_unit       NUMERIC(10,2) NOT NULL DEFAULT 0,
  price_negotiable     BOOLEAN NOT NULL DEFAULT FALSE,
  available_from       DATE NOT NULL DEFAULT CURRENT_DATE,
  available_until      DATE,
  transport_included   BOOLEAN NOT NULL DEFAULT FALSE,
  status               listing_status NOT NULL DEFAULT 'active',
  boost_active         BOOLEAN NOT NULL DEFAULT FALSE,
  lat                  DOUBLE PRECISION NOT NULL,
  lng                  DOUBLE PRECISION NOT NULL,
  geom                 GEOMETRY(POINT, 4326),
  created_at           TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at           TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE OR REPLACE FUNCTION sync_listing_geom()
RETURNS TRIGGER AS $$
BEGIN NEW.geom := ST_SetSRIDST_MakePoint(NEW.lng, NEW.lat), 4326); RETURN NEW; END; $$ LANGUAGE plpgsql;
CREATE TRIGGER trg_listing_geom BEFORE INSERT OR UPDATE ON listings FOR EACH ROW EXECUTE FUNCTION sync_listing_geom();
CREATE INDEX idx_listings_geom ON listings USING GIST(geom);

CREATE TABLE matches (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  supply_listing_id UUID NOT NULL REFERENCES listings(id),
  demand_listing_id UUID NOT NULL REFERENCES listings(id),
  score_overall NUMERIC(4,3) NOT NULL,
  status TEXT NOT NULL DEFAULT 'suggested',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE bookings (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  match_id UUID NOT NULL REFERENCES matches(id),
  supply_company_id UUID NOT NULL REFERENCES companies(id),
  demand_company_id UUID NOT NULL REFERENCES companies(id),
  volume_m3 NUMERIC(10,2) NOT NULL,
  total_rand NUMERIC(12,2) NOT NULL,
  status booking_status NOT NULL DEFAULT 'pending_payment',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE agent_configs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  company_id UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
  agent_type agent_type NOT NULL,
  name TEXT NOT NULL,
  enabled BOOLEAN NOT NULL DEFAULT TRUE,
  mode agent_mode NOT NULL DEFAULT 'alert_only',
  score_threshold NUMERIC(4,3) NOT NULL DEFAULT 0.75,
  max_distance_km NUMERIC(6,1) NOT NULL DEFAULT 25,
  notify_email BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(company_id, agent_type)
);

ALTER TABLE companies ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE sites ENABLE ROW LEVEL SECURITY;
ALTER TABLE listings ENABLE ROW LEVEL SECURITY;
ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE agent_configs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users read own profile" ON user_profiles FOR SELECT USING (id = auth.uid());
CREATE POLCIY tActive listings are public" ON listings FOR SELECT USING (status = 'active');
CREATE POLICY "Users manage own listings" ON listings FOR ALL USING (company_id IN (SELECT company_id FROM user_profiles WHERE id = auth.uid()));
CREATE POLICY "Parties see own bookings" ON bookings FOR SELECT USING (supply_company_id IN (SELECT company_id FROM user_profiles WHERE id = auth.uid()) OR demand_company_id IN (SELECT company_id FROM user_profiles WHERE id = auth.uid()));
CREATE POLICY "Company sees own agent configs" ON agent_configs FOR ALL USING (company_id IN (SELECT company_id FROM user_profiles WHERE id = auth.uid()));

CREATE OR REPLACE FUNCTION listings_within_km(_lat DOUBLE PRECISION, _lng DOUBLE PRECISION, _km DOUBLE PRECISION DEFAULT 25, _type listing_type DEFAULT NULL)
RETURNS SETOF listings AS $$
BEGIN RETURN QUERY SELECT l.* FROM listings l WHERE l.status = 'active' AND (_type IS NULL OR l.listing_type = _type) AND ST_DWithin(l.geom::geography, ST_SetSRID(ST_MakePoint(_lng, _lat), 4326)::geography, _km * 1000) ORDER BY l.geom::geography <-> ST_SetSRID(ST_MakePoint(_lng, _lat), 4326)::geography; END; $$ LANGUAGE plpgsql STABLE;

CREATE OR REPLACE FUNCTION set_updated_at() RETURNS TRIGGER AS $$ BEGIN NEW.updated_at := NOW(); RETURN NEW; END; $$ LANGUAGE plpgsql;
CREATE TRIGGER trg_companies_updated BEFORE UPDATE ON companies FOR EACH ROW EXECUTE FUNCTION set_updated_at();
CREATE TRIGGER trg_listings_updated BEFORE UPDATE ON listings FOR EACH ROW EXECUTE FUNCTION set_updated_at();
CREATE TRIGGER trg_bookings_updated BEFORE UPDATE ON bookings FOR EACH ROW EXECUTE FUNCTION set_updated_at();
