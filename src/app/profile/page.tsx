"use client";

import React, { useEffect, useState } from "react";
import { Loader2, User, MapPin, ShoppingBag, CheckCircle, ShieldAlert, Star } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

interface Order {
  id: string;
  order_number: string;
  total_paise: number;
  status: string;
  payment_status: string;
  created_at: string;
  delivery_address: string;
}

export default function ProfilePage() {
  const supabase = createClient();
  
  const [profile, setProfile] = useState<any>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);

  // Address inputs
  const [addressLine1, setAddressLine1] = useState("");
  const [pincode, setPincode] = useState("");
  const [fullName, setFullName] = useState("");

  // Feedback states
  const [feedbackOrderId, setFeedbackOrderId] = useState<string | null>(null);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [submittingFeedback, setSubmittingFeedback] = useState(false);

  async function loadData() {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        window.location.href = "/auth";
        return;
      }

      const [profileRes, ordersRes] = await Promise.all([
        fetch("/api/profile"),
        fetch("/api/orders"),
      ]);

      if (profileRes.ok && ordersRes.ok) {
        const profileData = await profileRes.json();
        setProfile(profileData);
        setFullName(profileData.full_name || "");
        setAddressLine1(profileData.address_line1 || "");
        setPincode(profileData.pincode || "");

        setOrders(await ordersRes.json());
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setUpdating(true);
    try {
      const res = await fetch("/api/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          full_name: fullName,
          address_line1: addressLine1,
          pincode,
        }),
      });
      if (res.ok) {
        loadData();
      }
    } catch (err) {
      console.error(err);
    } finally {
      setUpdating(false);
    }
  };

  const handleCancelOrder = async (orderId: string) => {
    if (!confirm("Are you sure you want to cancel this order?")) return;
    try {
      const res = await fetch(`/api/orders/${orderId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: "cancelled" }),
      });
      if (res.ok) {
        loadData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleSubmitFeedback = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!feedbackOrderId) return;
    setSubmittingFeedback(true);
    try {
      const res = await fetch(`/api/orders/${feedbackOrderId}/feedback`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          product_rating: rating,
          delivery_rating: rating,
          comment,
        }),
      });

      if (res.ok) {
        setFeedbackOrderId(null);
        setComment("");
        alert("Thank you for your feedback!");
        loadData();
      }
    } catch (err) {
      console.error(err);
    } finally {
      setSubmittingFeedback(false);
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-3">
        <Loader2 className="w-8 h-8 text-brand-primary animate-spin" />
        <p className="text-xs font-heading font-extrabold tracking-widest text-slate-500 uppercase">
          Loading profile...
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-6 font-body">
      <div className="max-w-4xl mx-auto space-y-10">
        
        {/* Profile Card & Form */}
        <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-8 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="space-y-4">
            <div className="w-16 h-16 bg-emerald-50 text-brand-primary border border-emerald-100 rounded-full flex items-center justify-center">
              <User className="w-7 h-7" />
            </div>
            <div>
              <h2 className="font-heading text-lg font-extrabold text-slate-800">
                {profile?.full_name || "My Account"}
              </h2>
              <p className="text-xs text-slate-400 font-semibold mt-0.5">{profile?.email}</p>
              <span className="inline-block mt-2 px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-100 text-[8px] font-extrabold text-brand-primary uppercase tracking-wider">
                {profile?.role} Account
              </span>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleUpdateProfile} className="md:col-span-2 space-y-4">
            <h3 className="font-heading text-xs font-extrabold uppercase tracking-widest text-slate-400">
              Delivery Coordinates
            </h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[9px] font-extrabold uppercase text-slate-400">Full Name</label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none focus:border-brand-primary"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[9px] font-extrabold uppercase text-slate-400">Pincode</label>
                <input
                  type="text"
                  required
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value)}
                  className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none focus:border-brand-primary"
                />
              </div>

              <div className="space-y-1 sm:col-span-2">
                <label className="text-[9px] font-extrabold uppercase text-slate-400">Street Address</label>
                <input
                  type="text"
                  required
                  value={addressLine1}
                  onChange={(e) => setAddressLine1(e.target.value)}
                  className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none focus:border-brand-primary"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={updating}
              className="px-4 py-2.5 bg-brand-primary hover:bg-[#06180f] text-white text-xs font-heading font-extrabold uppercase tracking-wider rounded-xl transition-all shadow-md disabled:opacity-50"
            >
              {updating ? "Saving Changes..." : "Update Details"}
            </button>
          </form>
        </div>

        {/* Order History */}
        <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-8 space-y-6">
          <h3 className="font-heading text-sm font-extrabold text-slate-800 uppercase tracking-wider flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-slate-500" /> Order History
          </h3>

          <div className="space-y-4">
            {orders.map((order) => (
              <div
                key={order.id}
                className="p-5 border border-slate-100 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2">
                    <span className="font-heading text-xs font-extrabold text-brand-primary">
                      {order.order_number}
                    </span>
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[8px] font-extrabold uppercase tracking-wider ${
                        order.status === "delivered"
                          ? "bg-emerald-50 text-emerald-700 border border-emerald-100"
                          : order.status === "cancelled"
                          ? "bg-rose-50 text-rose-700 border border-rose-100"
                          : "bg-amber-50 text-amber-700 border border-amber-100"
                      }`}
                    >
                      {order.status}
                    </span>
                  </div>
                  <p className="text-[10px] text-slate-500">
                    Placed: {new Date(order.created_at).toLocaleDateString("en-IN")} | Amount:{" "}
                    <strong>₹{order.total_paise / 100}</strong>
                  </p>
                </div>

                <div className="flex gap-2">
                  {order.status === "delivered" && (
                    <button
                      onClick={() => setFeedbackOrderId(order.id)}
                      className="px-3.5 py-2 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-100 text-[10px] font-bold rounded-xl transition-all"
                    >
                      Leave Feedback
                    </button>
                  )}
                  {(order.status === "pending" || order.status === "confirmed") && (
                    <button
                      onClick={() => handleCancelOrder(order.id)}
                      className="px-3.5 py-2 bg-rose-50 hover:bg-rose-100 text-rose-600 border border-rose-100 text-[10px] font-bold rounded-xl transition-all"
                    >
                      Cancel Order
                    </button>
                  )}
                </div>
              </div>
            ))}

            {orders.length === 0 && (
              <p className="text-xs text-slate-400 font-semibold text-center py-6">
                You haven't placed any orders yet.
              </p>
            )}
          </div>
        </div>

        {/* Feedback Modal overlay */}
        {feedbackOrderId && (
          <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-6">
            <div className="bg-white rounded-3xl border border-slate-100 shadow-xl max-w-md w-full p-6 space-y-4">
              <h3 className="font-heading text-sm font-extrabold text-slate-800 uppercase tracking-wider">
                Leave Delivery Feedback
              </h3>
              
              <form onSubmit={handleSubmitFeedback} className="space-y-4">
                <div className="space-y-1">
                  <label className="text-[9px] font-extrabold uppercase text-slate-400 block">Rating (1-5)</label>
                  <div className="flex gap-1 text-amber-400">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        type="button"
                        key={star}
                        onClick={() => setRating(star)}
                        className="p-1 hover:scale-110 transition-transform"
                      >
                        <Star className={`w-5 h-5 ${star <= rating ? "fill-amber-400" : ""}`} />
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[9px] font-extrabold uppercase text-slate-400 block">Comment</label>
                  <textarea
                    required
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    className="w-full px-3.5 py-2 border border-slate-200 rounded-xl text-xs focus:outline-none h-20"
                    placeholder="Tell us about the freshness of the greens and rider speed..."
                  />
                </div>

                <div className="flex gap-2 justify-end">
                  <button
                    type="submit"
                    disabled={submittingFeedback}
                    className="px-4 py-2 bg-brand-primary text-white text-xs font-bold rounded-xl transition-all"
                  >
                    Submit
                  </button>
                  <button
                    type="button"
                    onClick={() => setFeedbackOrderId(null)}
                    className="px-4 py-2 bg-slate-150 text-slate-600 text-xs font-bold rounded-xl transition-all"
                  >
                    Close
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
