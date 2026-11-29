import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import DashboardMetricsGrid from "@/components/dashboard/MetricsGrid";
import RecentActivity from "@/components/dashboard/RecentActivity";
import AgentAlerts from "@/components/dashboard/AgentAlerts";
import ListingsMap from "@/components/maps/ListingsMap";

export const metadata: Metadata = { title: "Dashboard" };

export default async function DashboardPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  // Fetch recent listings and bookings
  const [{ data: listings }, { data: bookings }] = await Promise.all([
    supabase
      .from("listings")
      .select("*")
      .eq("status", "active")
      .order("created_at", { ascending: false })
      .limit(10),
    supabase
      .from("bookings")
      .select("*, match:matches(*)")
      .order("created_at", { ascending: false })
      .limit(5),
  ]);

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-navy tracking-tight">Dashboard</h1>
          <p className="text-gray-500 text-sm mt-0.5">
            Welcome back — here&apos;s what&apos;s happening on the exchange
          </p>
        </div>
        <a href="/listings/new" className="btn-primary flex items-center gap-2 text-sm">
          + Post Listing
        </a>
      </div>

      {/* KPI Grid */}
      <DashboardMetricsGrid />

      {/* Two-column layout */}
      <div className="grid grid-cols-1 xl:grid-cols-5 gap-6">
        {/* Map */}
        <div className="xl:col-span-3">
          <div className="card h-96 p-0 overflow-hidden">
            <ListingsMap listings={listings || []} />
          </div>
        </div>

        {/* Agent Alerts */}
        <div className="xl:col-span-2">
          <AgentAlerts />
        </div>
      </div>

      {/* Recent Activity */}
      <RecentActivity bookings={bookings || []} />
    </div>
  );
}
