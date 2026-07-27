"use client";

import React from "react";
import { Navigation2, LogOut } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

export default function DeliveryLayout({ children }: { children: React.ReactNode }) {
  const supabase = createClient();

  const handleLogout = async () => {
    await supabase.auth.signOut();
    window.location.href = "/";
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col font-body">
      {/* Mobile Top Header */}
      <header className="h-16 border-b border-slate-800 bg-slate-950 px-4 flex items-center justify-between sticky top-0 z-50">
        <div className="flex items-center gap-2">
          <Navigation2 className="w-5 h-5 text-emerald-400 rotate-45" />
          <span className="font-heading font-extrabold text-xs tracking-wider uppercase text-white">
            FarmHour Delivery Hub
          </span>
        </div>
        <button
          onClick={handleLogout}
          className="p-2 text-slate-400 hover:text-rose-400 hover:bg-slate-800/40 rounded-xl transition-all"
        >
          <LogOut className="w-4 h-4" />
        </button>
      </header>

      {/* Viewport container */}
      <main className="flex-grow flex flex-col p-4 max-w-md w-full mx-auto pb-20">
        {children}
      </main>
    </div>
  );
}
