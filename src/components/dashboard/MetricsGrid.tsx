"use client";

import { TrendingUp, Package, Truck, Zap } from "lucide-react";

const metrics = [
  { label: "Active Listings", value: "12", change: "+3 this week", icon: Package },
  { label: "Bookings", value: "8", change: "+2 vs last month", icon: Truck },
  { label: "Revenue", value: "R42,800", change: "+18%", icon: TrendingUp },
  { label: "Agent Actions", value: "34", change: "This week", icon: Zap },
];

export default function DashboardMetricsGrid() {
  return (
    <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
      {metrics.map((m) => {
        const Icon = m.icon;
        return (
          <div key={m.label} className="card">
            <Icon size={19} className="text-navy/60 mb-3" />
            <div className="text-2xl font-bold text-navy">{m.value}</div>
            <div className="text-gray-500 text-sm mt-1">{m.label}</div>
            <div className="text-xs text-teal-600 mt-1">{m.change}</div>
          </div>
        );
      })}
    </div>
  );
}
