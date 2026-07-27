"use client";

import React, { useEffect, useState } from "react";
import { Loader2, Search, Filter, Truck, Check } from "lucide-react";

interface OrderItem {
  id: string;
  product_name: string;
  quantity: number;
  unit_price_paise: number;
  total_price_paise: number;
}

interface Order {
  id: string;
  order_number: string;
  status: string;
  total_paise: number;
  created_at: string;
  delivery_name: string;
  delivery_phone: string;
  delivery_address: string;
  delivery_zone: string;
  payment_method: string;
  payment_status: string;
  assigned_partner_id: string | null;
  order_items: OrderItem[];
}

interface Partner {
  id: string;
  partner_name: string;
  zone: string;
  is_available: boolean;
}

export default function AdminOrders() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [partners, setPartners] = useState<Partner[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState<string>("");
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  async function loadData() {
    try {
      const url = filterStatus 
        ? `/api/admin/orders?status=${filterStatus}`
        : "/api/admin/orders";
        
      const [ordersRes, partnersRes] = await Promise.all([
        fetch(url),
        fetch("/api/admin/partners")
      ]);

      if (ordersRes.ok && partnersRes.ok) {
        setOrders(await ordersRes.json());
        setPartners(await partnersRes.json());
      }
    } catch (err) {
      console.error("Failed to load orders:", err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadData();
  }, [filterStatus]);

  const handleUpdateStatus = async (orderId: string, status: string) => {
    setUpdatingId(orderId);
    try {
      const res = await fetch("/api/admin/orders", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ order_id: orderId, status }),
      });
      if (res.ok) {
        loadData();
      }
    } catch (err) {
      console.error(err);
    } finally {
      setUpdatingId(null);
    }
  };

  const handleAssignPartner = async (orderId: string, partnerId: string) => {
    setUpdatingId(orderId);
    try {
      const res = await fetch("/api/admin/orders", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          order_id: orderId, 
          assigned_partner_id: partnerId === "unassign" ? null : partnerId,
          status: partnerId === "unassign" ? "confirmed" : "assigned"
        }),
      });
      if (res.ok) {
        loadData();
      }
    } catch (err) {
      console.error(err);
    } finally {
      setUpdatingId(null);
    }
  };

  const filteredOrders = orders.filter(
    (o) =>
      o.order_number.toLowerCase().includes(searchTerm.toLowerCase()) ||
      o.delivery_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      o.delivery_phone.includes(searchTerm)
  );

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="font-heading text-2xl font-extrabold text-slate-800">
            Order Fulfillment
          </h1>
          <p className="text-xs text-brand-textLight mt-1">
            Review order details, adjust preparation steps, and assign delivery riders.
          </p>
        </div>

        {/* Filter controls */}
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search ID, name..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none focus:border-brand-primary w-48 sm:w-64"
            />
          </div>

          <div className="relative flex items-center gap-1.5 px-3.5 py-2 border border-slate-200 rounded-xl bg-white text-xs font-bold text-slate-600">
            <Filter className="w-3.5 h-3.5" />
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="focus:outline-none bg-transparent cursor-pointer font-bold"
            >
              <option value="">All Statuses</option>
              <option value="pending">Pending</option>
              <option value="confirmed">Confirmed</option>
              <option value="preparing">Preparing</option>
              <option value="assigned">Assigned</option>
              <option value="out_for_delivery">Out for Delivery</option>
              <option value="delivered">Delivered</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>
        </div>
      </div>

      {loading ? (
        <div className="flex flex-col items-center justify-center min-h-[40vh] gap-3">
          <Loader2 className="w-8 h-8 text-brand-primary animate-spin" />
          <p className="text-xs font-heading font-extrabold tracking-widest text-brand-textLight uppercase">
            Syncing order list...
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredOrders.map((order) => (
            <div
              key={order.id}
              className="bg-white rounded-3xl border border-slate-100 shadow-sm p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-6"
            >
              {/* Order Info & Items */}
              <div className="space-y-4 flex-grow max-w-2xl">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-heading text-sm font-extrabold text-slate-800">
                    {order.order_number}
                  </span>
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
                  <span className="text-[10px] text-slate-400 font-semibold">
                    {new Date(order.created_at).toLocaleString("en-IN", {
                      dateStyle: "medium",
                      timeStyle: "short",
                    })}
                  </span>
                </div>

                {/* Items and total list */}
                <div className="bg-slate-50/50 rounded-2xl p-4 border border-slate-100 text-xs space-y-2">
                  <div className="font-bold text-slate-500 uppercase tracking-wider text-[10px]">
                    Items Summary
                  </div>
                  {order.order_items.map((item) => (
                    <div key={item.id} className="flex justify-between font-semibold">
                      <span className="text-slate-700">
                        {item.product_name} <strong className="text-brand-primary">x{item.quantity}</strong>
                      </span>
                      <span className="text-slate-800">₹{item.total_price_paise / 100}</span>
                    </div>
                  ))}
                  <div className="border-t border-slate-200/60 pt-2 flex justify-between font-bold text-slate-800">
                    <span>Grand Total</span>
                    <span>₹{order.total_paise / 100}</span>
                  </div>
                </div>

                {/* Address info */}
                <div className="text-xs space-y-1">
                  <p className="font-bold text-slate-700">
                    Deliver to: {order.delivery_name} ({order.delivery_phone})
                  </p>
                  <p className="text-slate-500">
                    Address: {order.delivery_address}, Zone:{" "}
                    <strong className="text-brand-primary uppercase">{order.delivery_zone}</strong>
                  </p>
                </div>
              </div>

              {/* Action Columns */}
              <div className="flex flex-col sm:flex-row gap-4 items-stretch lg:items-center shrink-0">
                {/* Driver allocation select */}
                <div className="space-y-1.5">
                  <label className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 flex items-center gap-1">
                    <Truck className="w-3.5 h-3.5 text-slate-500" /> Assign Rider
                  </label>
                  <select
                    value={order.assigned_partner_id || ""}
                    onChange={(e) => handleAssignPartner(order.id, e.target.value)}
                    disabled={updatingId === order.id}
                    className="w-full sm:w-48 px-3.5 py-2 border border-slate-200 rounded-xl text-xs font-semibold bg-white focus:outline-none focus:border-brand-primary cursor-pointer disabled:opacity-50"
                  >
                    <option value="">Not Assigned</option>
                    {partners
                      .filter((p) => p.zone === order.delivery_zone)
                      .map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.partner_name} {!p.is_available && "(Busy)"}
                        </option>
                      ))}
                    {order.assigned_partner_id && (
                      <option value="unassign">Unassign / Return to Confirmed</option>
                    )}
                  </select>
                </div>

                {/* Manual status update */}
                <div className="space-y-1.5">
                  <label className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                    Update Status
                  </label>
                  <div className="flex gap-2">
                    {order.status === "confirmed" && (
                      <button
                        onClick={() => handleUpdateStatus(order.id, "preparing")}
                        disabled={updatingId === order.id}
                        className="px-4 py-2 bg-brand-primary/10 hover:bg-brand-primary/20 text-brand-primary border border-brand-primary/20 text-xs font-bold rounded-xl transition-all flex items-center gap-1"
                      >
                        Start Harvest
                      </button>
                    )}
                    {order.status === "preparing" && (
                      <button
                        onClick={() => handleUpdateStatus(order.id, "out_for_delivery")}
                        disabled={updatingId === order.id}
                        className="px-4 py-2 bg-orange-50 hover:bg-orange-100 text-orange-700 border border-orange-200 text-xs font-bold rounded-xl transition-all"
                      >
                        Out for Delivery
                      </button>
                    )}
                    {order.status === "out_for_delivery" && (
                      <button
                        onClick={() => handleUpdateStatus(order.id, "delivered")}
                        disabled={updatingId === order.id}
                        className="px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold rounded-xl transition-all shadow-md flex items-center gap-1"
                      >
                        <Check className="w-3.5 h-3.5" /> Delivered
                      </button>
                    )}
                    {order.status !== "delivered" && order.status !== "cancelled" && (
                      <button
                        onClick={() => handleUpdateStatus(order.id, "cancelled")}
                        disabled={updatingId === order.id}
                        className="px-4 py-2 bg-rose-50 hover:bg-rose-100 text-rose-600 border border-rose-200 text-xs font-bold rounded-xl transition-all"
                      >
                        Cancel
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
          {filteredOrders.length === 0 && (
            <div className="bg-white rounded-3xl border border-slate-100 p-12 text-center text-slate-400 font-semibold text-xs">
              No orders matched your search filters.
            </div>
          )}
        </div>
      )}
    </div>
  );
}
