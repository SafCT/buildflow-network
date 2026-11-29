import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import ListingsExchange from "@/components/listings/ListingsExchange";

export const metadata: Metadata = { title: "Exchange" };

export default async function ListingsPage({
  searchParams,
}: {
  searchParams: { [key: string]: string | string[] | undefined };
}) {
  const supabase = await createClient();

  let query = supabase
    .from("listings")
    .select("*, company:companies(name, reputation_score, verified), site:sites(suburb, city)")
    .eq("status", "active")
    .order("boost_active", { ascending: false })
    .order("created_at", { ascending: false });

  // Apply filters from searchParams
  if (searchParams.type) query = query.eq("listing_type", searchParams.type);
  if (searchParams.category) query = query.eq("material_category", searchParams.category);

  const { data: listings, error } = await query.limit(50);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-navy tracking-tight">Exchange</h1>
          <p className="text-gray-500 text-sm mt-0.5">Live construction materials marketplace · Cape Town Metro</p>
        </div>
        <div className="flex gap-3">
          <a href="/listings?view=map" className="btn-secondary text-sm flex items-center gap-2">
            🗺 Map View
          </a>
          <a href="/listings/new" className="btn-primary text-sm flex items-center gap-2">
            + Post Listing
          </a>
        </div>
      </div>

      <ListingsExchange initialListings={listings || []} />
    </div>
  );
}
