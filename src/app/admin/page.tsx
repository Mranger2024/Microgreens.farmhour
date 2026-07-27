"use client";

import React, { useEffect, useState } from "react";
import { 
  TrendingUp, 
  ShoppingBag, 
  Calendar, 
  Users, 
  Loader2, 
  ArrowRight,
  CheckCircle,
  Truck,
  AlertTriangle
} from "lucide-react";
import Link from "next/link";

interface DashboardStats {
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

interface RecentOrder {
  id: string;
  order_number: string;
  total_paise: number;
  status: string;
  created_at: string;
  delivery_name: string;
  delivery_zone: string;
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [recentOrders, setRecentOrders] = useState<RecentOrder[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadDashboardData() {
      try {
        const [statsRes, ordersRes] = await Promise.all([
          fetch("/api/admin/analytics"),
          fetch("/api/admin/orders?limit=5")
        ]);
        
        if (statsRes.ok && ordersRes.ok) {
          const statsData = await statsRes.json();
          const ordersData = await ordersRes.json();
          setStats(statsData);
          setRecentOrders(ordersData.slice(0, 5));
        }
      } catch (err) {
        console.error("Failed to load admin stats:", err);
      } finally {
        setLoading(false);
      }
    }

    loadDashboardData();
  }, []);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-3">
        <Loader2 className="w-10 h-10 text-brand-primary animate-spin" />
        <p className="text-xs font-heading font-extrabold tracking-widest text-brand-textLight uppercase">
          Loading metrics...
        </p>
      </div>
    );
  }

  const statCards = [
    {
      title: "Total Revenue",
      value: `₹${stats?.revenue.toLocaleString() || "0"}`,
      desc: "All paid orders settled",
      icon: <TrendingUp className="w-6 h-6 text-emerald-600" />,
      bg: "bg-emerald-50/50 border-emerald-100",
    },
    {
      title: "Today's Orders",
      value: stats?.total_orders || "0",
      desc: `${stats?.orders.pending || 0} pending confirmation`,
      icon: <ShoppingBag className="w-6 h-6 text-blue-600" />,
      bg: "bg-blue-50/50 border-blue-100",
    },
    {
      title: "Active Subscriptions",
      value: stats?.active_subscriptions || "0",
      desc: "Rotational weekly deliveries",
      icon: <Calendar className="w-6 h-6 text-purple-600" />,
      bg: "bg-purple-50/50 border-purple-100",
    },
    {
      title: "Delivery Fleet",
      value: `${stats?.partners.available || 0} / ${stats?.partners.active || 0}`,
      desc: "Riders online & available",
      icon: <Users className="w-6 h-6 text-orange-600" />,
      bg: "bg-orange-50/50 border-orange-100",
    },
  ];

  return (
    <div className="space-y-10">
      {/* Top Welcome Title */}
      <div>
        <h1 className="font-heading text-2xl font-extrabold text-slate-800">
          Welcome back, Admin
        </h1>
        <p className="text-xs text-brand-textLight mt-1">
          Monitor your hydroponic harvest delivery updates and logistic schedules.
        </p>
      </div>

      {/* Grid of stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {statCards.map((card, idx) => (
          <div
            key={idx}
            className={`p-6 bg-white rounded-3xl border border-slate-100 shadow-sm flex items-start justify-between ${card.bg}`}
          >
            <div className="space-y-2">
              <span className="text-xs font-bold text-slate-500">{card.title}</span>
              <h3 className="font-heading text-2xl font-extrabold text-slate-800">
                {card.value}
              </h3>
              <p className="text-[10px] text-slate-500 font-semibold">{card.desc}</p>
            </div>
            <div className="p-3 bg-white rounded-2xl border border-slate-100 shadow-sm">
              {card.icon}
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Orders Table */}
        <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-6 lg:col-span-2 space-y-6">
          <div className="flex justify-between items-center">
            <h3 className="font-heading text-sm font-extrabold text-slate-800 uppercase tracking-wider">
              Recent Orders
            </h3>
            <Link
              href="/admin/orders"
              className="text-xs font-bold text-brand-primary flex items-center gap-1 hover:gap-1.5 transition-all"
            >
              All Orders <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs font-medium divide-y divide-slate-100">
              <thead>
                <tr className="text-slate-400 font-bold uppercase tracking-wider pb-3">
                  <th className="pb-3">Order ID</th>
                  <th className="pb-3">Customer</th>
                  <th className="pb-3">Zone</th>
                  <th className="pb-3">Amount</th>
                  <th className="pb-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-600">
                {recentOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="py-4 font-bold text-brand-primary">
                      {order.order_number}
                    </td>
                    <td className="py-4 font-semibold text-slate-800">
                      {order.delivery_name}
                    </td>
                    <td className="py-4 uppercase">{order.delivery_zone}</td>
                    <td className="py-4 font-bold text-slate-800">
                      ₹{order.total_paise / 100}
                    </td>
                    <td className="py-4">
                      <span
                        className={`px-2.5 py-1 rounded-full text-[9px] font-extrabold uppercase tracking-wider ${
                          order.status === "delivered"
                            ? "bg-emerald-50 text-emerald-700 border border-emerald-100"
                            : order.status === "cancelled"
                            ? "bg-rose-50 text-rose-700 border border-rose-100"
                            : "bg-amber-50 text-amber-700 border border-amber-100"
                        }`}
                      >
                        {order.status}
                      </span>
                    </td>
                  </tr>
                ))}
                {recentOrders.length === 0 && (
                  <tr>
                    <td colSpan={5} className="py-8 text-center text-slate-400">
                      No orders placed yet.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Real-time Logistics Status list */}
        <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-6 space-y-6">
          <h3 className="font-heading text-sm font-extrabold text-slate-800 uppercase tracking-wider">
            Daily Operations Checklist
          </h3>

          <div className="space-y-4">
            <div className="flex gap-3.5 items-start">
              <div className="p-1.5 bg-emerald-50 rounded-lg text-emerald-700">
                <CheckCircle className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-slate-800">Supabase Connected</h4>
                <p className="text-[10px] text-slate-400 mt-0.5">
                  Secure RLS and public/admin credentials active.
                </p>
              </div>
            </div>

            <div className="flex gap-3.5 items-start">
              <div className="p-1.5 bg-brand-primary/10 rounded-lg text-brand-primary">
                <Truck className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-slate-800">Route Scheduler Ready</h4>
                <p className="text-[10px] text-slate-400 mt-0.5">
                  TSP 2-opt algorithms loaded and operational.
                </p>
              </div>
            </div>

            <div className="flex gap-3.5 items-start">
              <div className="p-1.5 bg-amber-50 rounded-lg text-amber-600">
                <AlertTriangle className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-slate-800">Seed Logs Monitor</h4>
                <p className="text-[10px] text-slate-400 mt-0.5">
                  Ensure new batch allocations are entered.
                </p>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100">
            <Link
              href="/admin/delivery-runs"
              className="w-full py-3 bg-[#0c2415] hover:bg-[#06180f] text-white text-xs font-heading font-extrabold uppercase tracking-wider rounded-xl transition-all flex items-center justify-center gap-1.5"
            >
              Optimize Delivery Runs
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
