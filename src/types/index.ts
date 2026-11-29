// ═══════════════════════════════════════════════════════════════
// BuildFlow Network — Core Type Definitions
// ═══════════════════════════════════════════════════════════════

// ── Company & Users ──────────────────────────────────────────

export type CompanyType =
  | "contractor"
  | "truck_operator"
  | "supplier"
  | "recycler"
  | "developer";

export type SubscriptionTier = "starter" | "professional" | "business" | "enterprise";

export interface Company {
  id: string;
  name: string;
  registration_number?: string;
  vat_number?: string;
  company_type: CompanyType;
  subscription_tier: SubscriptionTier;
  credit_approved: boolean;
  credit_limit_rand: number;
  payment_terms_days: number; // 0 | 30 | 60
  transport_reserve_rand: number;
  reputation_score: number; // 0.0 – 5.0
  total_transactions: number;
  verified: boolean;
  logo_url?: string;
  created_at: string;
  updated_at: string;
}

export interface UserProfile {
  id: string;
  company_id: string;
  full_name: string;
  role: "owner" | "admin" | "site_manager" | "driver" | "viewer";
  phone?: string;
  avatar_url?: string;
  company?: Company;
}

// ── Sites ────────────────────────────────────────────────────

export interface Site {
  id: string;
  company_id: string;
  name: string;
  address: string;
  suburb: string;
  city: string;
  province: string;
  lat: number;
  lng: number;
  active: boolean;
  created_at: string;
}

// ── Listings ─────────────────────────────────────────────────

export type ListingType = "supply" | "demand" | "transport";
export type MaterialCategory =
  | "fill_soil"
  | "crusher_run"
  | "sand"
  | "gravel"
  | "concrete_rubble"
  | "brick_rubble"
  | "steel"
  | "timber"
  | "topsoil"
  | "clay"
  | "rock"
  | "mixed_rubble"
  | "other";

export type ListingStatus = "active" | "matched" | "booked" | "completed" | "cancelled" | "expired";

export interface Listing {
  id: string;
  company_id: string;
  site_id: string;
  listing_type: ListingType;
  title: string;
  material_category: MaterialCategory;
  material_description?: string;
  volume_m3: number;
  volume_unit: "m3" | "tonnes" | "loads";
  price_per_unit: number;
  currency: "ZAR";
  price_negotiable: boolean;
  available_from: string;
  available_until?: string;
  transport_included: boolean;
  status: ListingStatus;
  boost_active: boolean;
  boost_expires_at?: string;
  images: string[];
  lat: number;
  lng: number;
  view_count: number;
  match_count: number;
  created_at: string;
  updated_at: string;
  // Relations
  company?: Company;
  site?: Site;
}

// ── Matches & Bookings ────────────────────────────────────────

export interface Match {
  id: string;
  supply_listing_id: string;
  demand_listing_id: string;
  transport_listing_id?: string;
  score_overall: number;
  score_material: number;
  score_volume: number;
  score_distance: number;
  score_price: number;
  score_reputation: number;
  distance_km: number;
  status: "suggested" | "viewed" | "accepted" | "rejected" | "expired";
  created_at: string;
  // Relations
  supply_listing?: Listing;
  demand_listing?: Listing;
  transport_listing?: Listing;
}

export type BookingStatus =
  | "pending_payment"
  | "payment_held"    // Escrow active
  | "confirmed"
  | "in_transit"
  | "delivered"
  | "disputed"
  | "completed"
  | "cancelled";

export interface Booking {
  id: string;
  match_id: string;
  supply_company_id: string;
  demand_company_id: string;
  carrier_company_id?: string;
  volume_m3: number;
  material_price_rand: number;
  transport_fee_rand: number;
  platform_fee_rand: number;
  total_rand: number;
  escrow_held: boolean;
  escrow_reference?: string;
  status: BookingStatus;
  pickup_scheduled_at?: string;
  delivered_at?: string;
  load_ticket_signed_at?: string;
  load_ticket_signature?: string;
  notes?: string;
  created_at: string;
  updated_at: string;
  // Relations
  match?: Match;
  load_ticket?: LoadTicket;
}

// ── Load Tickets ──────────────────────────────────────────────

export interface LoadTicket {
  id: string;
  booking_id: string;
  ticket_number: string;
  qr_code: string;
  driver_name: string;
  driver_id_number?: string;
  vehicle_registration: string;
  vehicle_type: string;
  load_volume_actual_m3: number;
  pickup_site: string;
  delivery_site: string;
  pickup_at?: string;
  delivery_at?: string;
  driver_signature?: string;
  receiver_signature?: string;
  gps_track?: object;
  photos: string[];
  status: "pending" | "in_transit" | "delivered" | "disputed";
  created_at: string;
}

// ── AI Agents ─────────────────────────────────────────────────

export type AgentType =
  | "procurement"
  | "disposal"
  | "truck_dispatch"
  | "recycling_intake"
  | "developer_planning";

export type AgentMode = "alert_only" | "recommend" | "autonomous";

export interface AgentConfig {
  id: string;
  company_id: string;
  agent_type: AgentType;
  name: string;
  enabled: boolean;
  mode: AgentMode;
  score_threshold: number; // 0.0 – 1.0 — only act above this
  material_categories: MaterialCategory[];
  max_distance_km: number;
  max_volume_m3?: number;
  min_price?: number;
  max_price?: number;
  notify_email: boolean;
  notify_whatsapp: boolean;
  notify_push: boolean;
  auto_book_above: number; // autonomous mode — book if score > this
  created_at: string;
  updated_at: string;
}

export interface AgentEvent {
  id: string;
  agent_config_id: string;
  company_id: string;
  event_type:
    | "listing_scored"
    | "match_found"
    | "alert_sent"
    | "booking_recommended"
    | "booking_auto_created"
    | "booking_rejected";
  listing_id?: string;
  match_id?: string;
  score: number;
  reasoning: string;
  action_taken: string;
  created_at: string;
}

// ── Payments ──────────────────────────────────────────────────

export interface Payment {
  id: string;
  booking_id: string;
  company_id: string;
  payment_type: "escrow_in" | "payout_supply" | "payout_carrier" | "platform_fee" | "subscription";
  amount_rand: number;
  status: "pending" | "processing" | "completed" | "failed" | "refunded";
  gateway: "payfast" | "peach_payments" | "manual";
  gateway_reference?: string;
  paid_at?: string;
  created_at: string;
}

export interface TradeAccount {
  id: string;
  company_id: string;
  credit_limit_rand: number;
  current_balance_rand: number;
  payment_terms_days: 30 | 60;
  overdue_amount_rand: number;
  last_payment_at?: string;
  status: "active" | "suspended" | "closed";
}

// ── Dashboard / Analytics ─────────────────────────────────────

export interface DashboardMetrics {
  active_listings: number;
  total_bookings_this_month: number;
  revenue_this_month_rand: number;
  materials_saved_m3: number;
  transport_trips_this_month: number;
  avg_match_score: number;
  pending_payments_rand: number;
  agent_actions_this_week: number;
}

// ── API Response Wrappers ─────────────────────────────────────

export interface ApiResponse<T> {
  data: T | null;
  error: string | null;
  success: boolean;
}

export interface PaginatedResponse<T> {
  data: T[];
  count: number;
  page: number;
  pageSize: number;
  hasMore: boolean;
}

// ── Filters ──────────────────────────────────────────────────

export interface ListingFilters {
  listing_type?: ListingType;
  material_category?: MaterialCategory[];
  min_volume?: number;
  max_volume?: number;
  min_price?: number;
  max_price?: number;
  lat?: number;
  lng?: number;
  radius_km?: number;
  suburb?: string;
  status?: ListingStatus;
  sort_by?: "created_at" | "price" | "volume" | "distance";
  sort_dir?: "asc" | "desc";
  page?: number;
  page_size?: number;
}
