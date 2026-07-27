"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  ShoppingBag,
  Sprout,
  Calendar,
  Truck,
  Users,
  BarChart3,
  LogOut,
  ChevronRight,
  UserCheck,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";

interface AdminSidebarItem {
  name: string;
  href: string;
  icon: React.ReactNode;
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const supabase = createClient();

  const menuItems: AdminSidebarItem[] = [
    { name: "Dashboard", href: "/admin", icon: <LayoutDashboard className="w-5 h-5" /> },
    { name: "Orders", href: "/admin/orders", icon: <ShoppingBag className="w-5 h-5" /> },
    { name: "Products CMS", href: "/admin/products", icon: <Sprout className="w-5 h-5" /> },
    { name: "Subscriptions", href: "/admin/subscriptions", icon: <Calendar className="w-5 h-5" /> },
    { name: "Subscribers", href: "/admin/subscribers", icon: <UserCheck className="w-5 h-5" /> },
    { name: "Delivery Runs", href: "/admin/delivery-runs", icon: <Truck className="w-5 h-5" /> },
    { name: "Partners", href: "/admin/partners", icon: <Users className="w-5 h-5" /> },
    { name: "Analytics", href: "/admin/analytics", icon: <BarChart3 className="w-5 h-5" /> },
  ];

  const handleLogout = async () => {
    await supabase.auth.signOut();
    window.location.href = "/";
  };

  return (
    <div className="min-h-screen flex bg-slate-50 text-slate-800 font-body">
      {/* Admin Sidebar */}
      <aside className="w-64 bg-[#0c2415] text-slate-200 flex flex-col justify-between border-r border-emerald-950/40 shrink-0 sticky top-0 h-screen z-20">
        <div>
          {/* Logo Brand area */}
          <div className="h-20 px-6 border-b border-emerald-950/40 flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/logob.png" alt="FarmHour Logo" className="h-10 object-contain rounded-md" />
              <span className="font-heading font-extrabold text-white text-sm tracking-wider uppercase">
                Admin
              </span>
            </Link>
          </div>

          {/* Navigation Links */}
          <nav className="p-4 space-y-1.5 flex-grow">
            {menuItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-xs font-bold tracking-wide transition-all duration-200 ${
                    isActive
                      ? "bg-brand-primary text-white shadow-md shadow-brand-primary/10"
                      : "text-slate-400 hover:text-white hover:bg-emerald-950/20"
                  }`}
                >
                  <div className="flex items-center gap-3.5">
                    {item.icon}
                    <span>{item.name}</span>
                  </div>
                  {isActive && <ChevronRight className="w-4 h-4" />}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Footer actions */}
        <div className="p-4 border-t border-emerald-950/40">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 text-xs font-bold text-slate-400 hover:text-rose-400 hover:bg-rose-950/10 rounded-xl transition-all"
          >
            <LogOut className="w-5 h-5" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main dashboard content container */}
      <main className="flex-grow flex flex-col min-w-0">
        <header className="h-20 bg-white border-b border-slate-200/60 px-8 flex items-center justify-between sticky top-0 z-10">
          <h2 className="font-heading text-lg font-extrabold text-slate-800 uppercase tracking-wider">
            FarmHour Control Center
          </h2>
          <div className="flex items-center gap-4">
            <span className="text-[10px] font-extrabold text-emerald-700 bg-emerald-50 border border-emerald-100 px-3 py-1 rounded-full uppercase tracking-widest">
              Live Monitoring
            </span>
          </div>
        </header>

        <div className="p-8 flex-grow max-w-7xl w-full mx-auto">{children}</div>
      </main>
    </div>
  );
}
