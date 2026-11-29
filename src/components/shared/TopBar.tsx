"use client";

import type { User } from "@supabase/supabase-js";
import { Bell, Search } from "lucide-react";

export default function TopBar({ user }: { user: User }) {
  return (
    <header className="h-16 bg-white border-b border-gray-100 flex items-center px-6 gap-4">
      <div className="flex-1 max-w-md relative">
        <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
        <input type="text" placeholder="Search listings..." className="w-full pl-9 pr-4 py-2 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:outline-none" />
      </div>
      <div className="flex items-center gap-3 ml-auto">
        <button className="w-9 h-9 flex items-center justify-center rounded-xl hover:bvgray-100 relative">
          <Bell size={18} className="text-gray-500" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-orange-500 rounded-full" />
        </button>
        <div className="w-8 h-8 rounded-full bg-navy flex items-center justify-center text-white text-xs font-bold">
          {user.email?.[0].toUpperCase() || "?"}
        </div>
      </div>
    </header>
  );
}
