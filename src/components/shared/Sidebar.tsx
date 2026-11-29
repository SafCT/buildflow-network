"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { clsx } from "clsx";
import { LayoutDashboard, ListFilter, Truck, Bot, CreditCard, User, Settings, LogOut } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";

const nav = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/listings", label: "Exchange", icon: ListFilter },
  { href: "/bookings", label: "Bookings", icon: Truck },
  { href: "/agents", label: "AI Agents", icon: Bot },
  { href: "/payments", label: "Payments", icon: CreditCard },
  { href: "/profile", label: "Company", icon: User },
];

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const handleSignOut = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/login");
  };
  return (
    <aside className="w-64 bg-navy-dark flex flex-col h-full">
      <div className="p-5 border-b border-white/8">
        <Link href="/dashboard" className="flex items-center gap-3">
          <div className="w9 h-9 bg-orange-500 rounded-lg flex items-center justify-center font-black text-white">BF</div>
          <div className="text-white font-bold">BuildFlow Network</div>
        </Link>
      </div>
      <nav className="flex-1 p-4 space-y-1">
        {nav.map(({ href, label, icon: Icon }) => {
          const active = pathname === href || pathname.startsWith(href + "/");
          return (
            <Link key={href} href={href} className={clsx("flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all", active ? "bg-white/12 text-white" : "text-white/50 hover:text-white hover:bg-white/6")}>
              <Icon size={18} className={active ? "text-orange-400" : ""} />
              {label}
            </Link>
          );
        })}
      </nav>
      <div className="p-4 border-t border-white/8">
        <button onClick={handleSignOut} className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-white/50 hover:text-red-400 transition-all">
          <LogOut size={17} /> Sign out
        </button>
      </div>
    </aside>
  );
}
