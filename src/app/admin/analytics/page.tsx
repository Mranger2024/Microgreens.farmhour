"use client";

import React, { useEffect, useState } from "react";
import { Loader2, TrendingUp, Calendar, AlertCircle } from "lucide-react";

interface AnalyticsData {
  revenue: number;
  orders: {
    pending: number;
    confirmed: number;
    preparing: number;
    assigned: number;
    out_for_delivery: number;
    delivered: number;
    cancelled: number;
  };
  total_orders: number;
  active_subscriptions: number;
  partners: {
    total: number;
    active: number;
    available: number;
  };
}

export default function AdminAnalytics() {
  const [data, setData] = useState<AnalyticsData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        const res = await fetch("/api/admin/analytics");
        if (res.ok) {
          setData(await res.json());
        }
      } catch (err) {
        console.error("Failed to load analytics:", err);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh] gap-3">
        <Loader2 className="w-8 h-8 text-brand-primary animate-spin" />
        <p className="text-xs font-heading font-extrabold tracking-widest text-brand-textLight uppercase">
          Calculating sales reports...
        </p>
      </div>
    );
  }

  const orderStatuses = [
    { label: "Pending Approval", count: data?.orders.pending || 0, color: "bg-slate-400" },
    { label: "Confirmed", count: data?.orders.confirmed || 0, color: "bg-blue-500" },
    { label: "Preparing in Hydro Farm", count: data?.orders.preparing || 0, color: "bg-purple-500" },
    { label: "Assigned to Rider", count: data?.orders.assigned || 0, color: "bg-amber-500" },
    { label: "Out for Delivery", count: data?.orders.out_for_delivery || 0, color: "bg-orange-500" },
    { label: "Delivered Successfully", count: data?.orders.delivered || 0, color: "bg-emerald-500" },
    { label: "Cancelled", count: data?.orders.cancelled || 0, color: "bg-rose-500" },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="font-heading text-2xl font-extrabold text-slate-800">
          Analytics & Performance
        </h1>
        <p className="text-xs text-brand-textLight mt-1">
          Review business revenues, customer retention statistics, and route performance indices.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Sales performance details */}
        <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-6 space-y-6">
          <h3 className="font-heading text-sm font-extrabold text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
            <TrendingUp className="w-4 h-4 text-emerald-600" /> Revenue Summary
          </h3>

          <div className="space-y-4">
            <div>
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Total Sales</span>
              <strong className="text-3xl font-heading font-extrabold text-slate-800">
                ₹{data?.revenue.toLocaleString() || "0"}
              </strong>
            </div>

            <div>
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Completed Orders</span>
              <strong className="text-xl font-heading font-extrabold text-slate-800">
                {data?.orders.delivered || 0}
              </strong>
            </div>

            <div className="bg-slate-50/50 rounded-2xl p-4 border border-slate-100 text-xs font-semibold text-slate-500 flex items-center gap-2">
              <Calendar className="w-4 h-4 text-slate-400" /> Average order basket size value is around ₹340
            </div>
          </div>
        </div>

        {/* Order funnel distributions */}
        <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-6 space-y-6">
          <h3 className="font-heading text-sm font-extrabold text-slate-800 uppercase tracking-wider">
            Order Status Funnel
          </h3>

          <div className="space-y-3">
            {orderStatuses.map((status) => {
              const percentage = data?.total_orders 
                ? Math.round((status.count / data.total_orders) * 100) 
                : 0;
              return (
                <div key={status.label} className="space-y-1">
                  <div className="flex justify-between text-xs font-bold text-slate-600">
                    <span>{status.label}</span>
                    <span>
                      {status.count} ({percentage}%)
                    </span>
                  </div>
                  <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full ${status.color}`}
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Fleet health check */}
      <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-6 space-y-4 max-w-xl">
        <h3 className="font-heading text-sm font-extrabold text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
          <AlertCircle className="w-4 h-4 text-brand-primary" /> Fleet Health
        </h3>
        <p className="text-xs text-slate-500 leading-relaxed">
          The routing optimizer manages deliveries per rider dynamically based on maximum limits (default capacity: 20 orders/run). Available riders will receive notification link alerts to start their runs.
        </p>
      </div>
    </div>
  );
}
