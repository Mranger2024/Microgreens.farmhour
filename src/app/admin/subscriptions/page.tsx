"use client";

import React, { useEffect, useState } from "react";
import { Loader2, Calendar, ShieldCheck, HelpCircle } from "lucide-react";

interface Subscription {
  id: string;
  plan_name: string;
  price_paise: number;
  deliveries_per_month: number;
  status: string;
  next_billing_date: string;
  delivery_days: string[];
  preferred_slot: string;
  deliveries_remaining: number;
  total_deliveries_made: number;
  created_at: string;
}

export default function AdminSubscriptions() {
  const [subs, setSubs] = useState<Subscription[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadSubs() {
      try {
        const res = await fetch("/api/subscriptions"); // fetch lists using server cookies or general admin endpoints
        if (res.ok) {
          setSubs(await res.json());
        }
      } catch (err) {
        console.error("Failed to load subscriptions:", err);
      } finally {
        setLoading(false);
      }
    }

    loadSubs();
  }, []);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="font-heading text-2xl font-extrabold text-slate-800">
          Recurring Subscriptions
        </h1>
        <p className="text-xs text-brand-textLight mt-1">
          Monitor recurring subscriber contracts, rotation schedules, and billing cycles.
        </p>
      </div>

      {loading ? (
        <div className="flex flex-col items-center justify-center min-h-[40vh] gap-3">
          <Loader2 className="w-8 h-8 text-brand-primary animate-spin" />
          <p className="text-xs font-heading font-extrabold tracking-widest text-brand-textLight uppercase">
            Syncing subscriber database...
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {subs.map((sub) => (
            <div
              key={sub.id}
              className="bg-white rounded-3xl border border-slate-100 shadow-sm p-6 flex flex-col justify-between gap-6"
            >
              <div className="space-y-4">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-heading text-sm font-extrabold text-slate-800">
                      {sub.plan_name}
                    </h3>
                    <p className="text-[10px] text-slate-400 font-semibold mt-0.5">
                      Price: ₹{sub.price_paise / 100} / mo
                    </p>
                  </div>
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[8px] font-extrabold uppercase tracking-wider ${
                      sub.status === "active"
                        ? "bg-emerald-50 text-emerald-700 border border-emerald-100"
                        : "bg-rose-50 text-rose-700 border border-rose-100"
                    }`}
                  >
                    {sub.status}
                  </span>
                </div>

                <div className="bg-slate-50/50 rounded-2xl p-4 border border-slate-100 text-xs space-y-2.5">
                  <div className="flex justify-between">
                    <span className="text-slate-500 font-bold">Preferred Days</span>
                    <span className="text-slate-800 uppercase font-extrabold text-[9px] tracking-wider">
                      {sub.delivery_days?.join(", ") || "Tue, Fri"}
                    </span>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-slate-500 font-bold">Delivery Slot</span>
                    <span className="text-slate-800 uppercase font-extrabold text-[9px] tracking-wider">
                      {sub.preferred_slot || "morning"}
                    </span>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-slate-500 font-bold">Deliveries Left</span>
                    <span className="text-slate-800 font-bold">
                      {sub.deliveries_remaining} / {sub.deliveries_per_month}
                    </span>
                  </div>
                </div>

                <div className="text-xs space-y-1">
                  <div className="flex items-center gap-1 text-slate-500 font-semibold">
                    <Calendar className="w-3.5 h-3.5" /> Next Billing: {sub.next_billing_date}
                  </div>
                  <div className="flex items-center gap-1 text-slate-500 font-semibold">
                    <ShieldCheck className="w-3.5 h-3.5" /> Activated:{" "}
                    {new Date(sub.created_at).toLocaleDateString("en-IN")}
                  </div>
                </div>
              </div>

              <div className="border-t border-slate-50 pt-4 text-center">
                <span className="text-[10px] text-slate-400 font-semibold flex items-center justify-center gap-1">
                  <HelpCircle className="w-3.5 h-3.5" /> Manage via customer account page
                </span>
              </div>
            </div>
          ))}

          {subs.length === 0 && (
            <div className="bg-white border border-slate-100 rounded-3xl p-12 text-center text-slate-400 font-semibold text-xs col-span-full">
              No active subscription accounts registered.
            </div>
          )}
        </div>
      )}
    </div>
  );
}
