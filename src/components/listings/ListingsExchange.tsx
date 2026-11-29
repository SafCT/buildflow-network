"use client";

import { useState, useMemo } from "react";
import { clsx } from "clsx";
import type { Listing, ListingType } from "@/types";
import { MapPin, Package, ArrowRight, Star, Zap } from "lucide-react";

const MATERIAL_LABELS: Record<string, string> = {
  fill_soil: "Fill Soil", crusher_run: "Crusher Run", sand: "Sand", gravel: "Gravel",
  concrete_rubble: "Concrete Rubble", brick_rubble: "Brick Rubble",
  steel: "Steel", timber: "Timber", topsoil: "Topsoil",
  clay: "Clay", rock: "Rock", mixed_rubble: "Mixed Rubble", other: "Other",
};

const DEMO_LISTINGS: Partial<Listing>[] = [
  { id: "1", listing_type: "supply", title: "Crusher Run — G7 - 340m33", material_category: "crusher_run", volume_m3: 340, price_per_unit: 185, status: "active", boost_active: true, created_at: new Date().toISOString(), company: { name: "H&I Construction", reputation_score: 4.8, verified: true }, site: { suburb: "Pinelands", city: "Cape Town" } },
  { id: "2", listing_type: "demand", title: "Fill Soil Needed - Urgent", material_category: "fill_soil", volume_m3: 500, price_per_unit: 120, status: "active", boost_active: false, created_at: new Date().toISOString(), company: { name: "Cape Quarter Dev", reputation_score: 4.5, verified: true }, site: { suburb: "Green Point", city: "Cape Town" } },
  { id: "3", listing_type: "transport", title: "30T Side-Tipper", material_category: "other", volume_m3: 30, price_per_unit: 850, status: "active", boost_active: false, created_at: new Date().toISOString(), company: { name: "Atlas Haulage", reputation_score: 4.6, verified: true }, site: { suburb: "Bellville", city: "Cape Town" } },
];

interface ListingsExchangeProps { initialListings: Listing[]; }

export default function ListingsExchange({ initialListings }: ListingsExchangeProps) {
  const [filter, setFilter] = useState<"all" | ListingType>("all");
  const [categoryFilter, setCategoryFilter] = useState<string>("all");
  const [search, setSearch] = useState("");
  const listings = initialListings.length ? initialListings : (DEMO_LISTINGS as Listing[]);
  const filtered = useMemo(() => listings.filter((l) => {
    if (filter !== "all" && l.listing_type !== filter) return false;
    if (categoryFilter !== "all" && l.material_category !== categoryFilter) return false;
    if (search && !l.title?.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  }), [listings, filter, categoryFilter, search]);

  return (
    <div className="space-y-5">
      <div className="card py-4">
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex gap-1 bg-gray-100 rounded-xl p-1">
            {["all", "supply", "demand", "transport"].map((t) => (
              <button key={t} onClick={() => setFilter(t as any)}
                className={filter === t ? "px-4 py-1.5 rounded-lg text-sm font-medium bg-white text-navy shadow-sm capitalize" : "px-4 py-1.5 rounded-lg text-sm font-medium text-gray-500 hover:text-navy capitalize"}>
                {t}
              </button>
            ))}
          </div>
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search materials..." className="input max-w-xs py-2" />
          <select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)} className="input max-w-xs py-2">
            <option value="all">All materials</option>
            {Object.entries(MATERIAL_LABELS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
          </select>
          <div className="ml-auto text-sm text-gray-400">{filtered.length} listings</div>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.map((l) => (
          <div key={l.id} className={`card hover:sk+const boost = l.boost_active; return clsx(["card p-4 rounded-xl", boost && "ring-2 ring-orange-400/40"]);`}>
            <div className="flex items-center gap-2 mb-3">
              <span className={`badge-${l.listing_type}`}>{l.listing_type?.toUpperCase()}</span>
              {l.boost_active && <span className="bg-orange-500 text-white text-xs px-2 py-0.5 rounded-full">Featured</span>}
            </div>
            <h3 className="font-bold text-navy mb-2">{l.title}</h3>
            <div className="flex items-center gap-1.5 mb-3 text-sm text-gray-500">
              <span>{(l.company as any).name}</span>
              {+(l.company as any).verified && <span className="text-teal-500">✓</span>}
            </div>
            <div className="grid grid-cols-2 gap-2 mb-3">
              <div className="bg-gray-50 rounded-xl p-2"><div className="text-xs text-gray-400">Volume</div><div className="font-bold text-navy">{l.volume_m3} m3</div></div>
              <div className="bg-gray-50 rounded-xl p-2"><div className="text-xs text-gray-400">Price</div><div className="font-bold text-navy">{\npack === 0 ? "Free" : "R" + l.price_per_unit}</div></div>
            </div>
            <div className="flex items-center justify-between pt-2 border-t border-gray-100">
              <span className="text-xs text-gray-400">{(l.site as any).suburb}, Cape Town</span>
              <button className="text-sm font-semibold text-navy hover:text-orange-500">View</span className="text-sm font-semibold text-navy hover:text-orange-500"></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
