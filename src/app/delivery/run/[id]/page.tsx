"use client";

import React, { useEffect, useState } from "react";
import {
  Loader2,
  Phone,
  Map,
  Check,
  X,
  ChevronDown,
  ChevronUp,
  AlertCircle,
  ArrowLeft,
  Navigation,
  Key,
  Camera,
  Coins,
  ShieldCheck
} from "lucide-react";
import Link from "next/link";

interface OrderItem {
  id: string;
  product_name: string;
  quantity: number;
}

interface Order {
  id: string;
  order_number: string;
  status: string;
  delivery_name: string;
  delivery_phone: string;
  delivery_address: string;
  delivery_lat: number;
  delivery_lng: number;
  total_paise: number;
  payment_method: string;
  special_instructions: string;
  sequence_in_run: number;
  order_items: OrderItem[];
}

interface RunData {
  run: {
    id: string;
    run_date: string;
    zone: string;
    slot: string;
    status: string;
  };
  orders: Order[];
}

export default function ActiveDeliveryRun({ params }: { params: { id: string } }) {
  const [data, setData] = useState<RunData | null>(null);
  const [loading, setLoading] = useState(true);
  const [expandedOrderId, setExpandedOrderId] = useState<string | null>(null);
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  // Advanced verification options
  const [showOtpPrompt, setShowOtpPrompt] = useState<string | null>(null);
  const [otpInput, setOtpInput] = useState("");
  const [otpError, setOtpError] = useState(false);
  const [photoProofSelected, setPhotoProofSelected] = useState<Record<string, boolean>>({});

  async function loadRunDetails() {
    try {
      const res = await fetch(`/api/delivery/run/${params.id}`);
      if (res.ok) {
        setData(await res.json());
      }
    } catch (err) {
      console.error("Failed to load run details:", err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadRunDetails();
  }, []);

  const handleUpdateStop = async (orderId: string, status: "delivered" | "failed") => {
    // If delivering, require OTP check first
    if (status === "delivered" && !showOtpPrompt && !data?.orders.find(o => o.id === orderId)?.status.includes("delivered")) {
      setShowOtpPrompt(orderId);
      setOtpInput("");
      setOtpError(false);
      return;
    }

    setUpdatingId(orderId);
    try {
      const res = await fetch(`/api/delivery/stop/${orderId}/complete`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      if (res.ok) {
        // If mock session, update state locally
        const isMock = document.cookie.includes("mock_session=true");
        if (isMock && data) {
          const updatedOrders = data.orders.map(o => 
            o.id === orderId ? { ...o, status: status } : o
          );
          setData({
            ...data,
            orders: updatedOrders
          });
        } else {
          loadRunDetails();
        }
        setShowOtpPrompt(null);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setUpdatingId(null);
    }
  };

  const handleVerifyOtp = (orderId: string) => {
    // Correct simulation code is "1234"
    if (otpInput === "1234") {
      handleUpdateStop(orderId, "delivered");
    } else {
      setOtpError(true);
    }
  };

  const handleSimulatePhoto = (orderId: string) => {
    setPhotoProofSelected({
      ...photoProofSelected,
      [orderId]: true
    });
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-20 gap-3">
        <Loader2 className="w-8 h-8 text-emerald-400 animate-spin" />
        <p className="text-[10px] font-heading font-extrabold tracking-widest text-slate-400 uppercase">
          Loading route steps...
        </p>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="text-center py-20 space-y-4">
        <AlertCircle className="w-10 h-10 text-rose-500 mx-auto" />
        <p className="text-xs font-semibold text-slate-400">Failed to load route configuration.</p>
        <Link href="/delivery" className="text-xs font-bold text-emerald-400 underline">
          Back to Dashboard
        </Link>
      </div>
    );
  }

  // Calculate run payout details (₹40 flat incentive per stop)
  const totalStops = data.orders.length;
  const runPayout = totalStops * 40;

  return (
    <div className="space-y-6">
      {/* Navigation header */}
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Link
            href="/delivery"
            className="p-2 bg-slate-950 border border-slate-800 rounded-xl text-slate-400 hover:text-white"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div>
            <h1 className="font-heading text-sm font-extrabold text-white uppercase tracking-wider">
              {data.run.zone} Zone Run
            </h1>
            <p className="text-[9px] text-slate-400 font-semibold">
              {data.run.run_date} | Slot:{" "}
              <span className="uppercase text-emerald-400 font-bold">{data.run.slot}</span>
            </p>
          </div>
        </div>

        {/* Expected payout badge */}
        <div className="text-right">
          <div className="text-[8px] text-slate-500 font-extrabold uppercase tracking-wide">Payout</div>
          <div className="text-[10px] font-extrabold text-emerald-400 flex items-center justify-end gap-0.5">
            <Coins className="w-3.5 h-3.5" /> ₹{runPayout}
          </div>
        </div>
      </div>

      {/* Stylized SVG Map/Route Navigator */}
      <div className="bg-slate-950 border border-slate-800 rounded-2xl p-4 space-y-3.5 shadow-lg">
        <div className="flex justify-between items-center text-[10px] font-extrabold text-slate-400 uppercase tracking-wide">
          <span>Optimized Route Connector</span>
          <span className="text-emerald-400 flex items-center gap-1 font-mono text-[9px]">
            <Navigation className="w-3 h-3 rotate-45" /> Live GPS Sequences
          </span>
        </div>

        <div className="relative h-20 bg-slate-900/60 border border-slate-850 rounded-xl overflow-hidden flex items-center justify-between px-6">
          {/* Connecting SVG Path Line */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none" xmlns="http://www.w3.org/2000/svg">
            <line x1="12%" y1="50%" x2="88%" y2="50%" stroke="#1e293b" strokeWidth="3" />
            <line
              x1="12%"
              y1="50%"
              x2={`${12 + (data.orders.filter(o => o.status === "delivered").length / totalStops) * 76}%`}
              y2="50%"
              stroke="#10b981"
              strokeWidth="3"
              className="transition-all duration-300"
            />
          </svg>

          {/* Hub node */}
          <div className="flex flex-col items-center gap-1 relative z-10">
            <div className="w-6 h-6 rounded-full bg-emerald-950 border border-emerald-500 text-[8px] font-extrabold text-emerald-400 flex items-center justify-center">
              HUB
            </div>
            <span className="text-[7px] text-slate-500 font-bold uppercase">Farm</span>
          </div>

          {/* Dynamic stop nodes */}
          {data.orders.map((order, idx) => {
            const isCompleted = order.status === "delivered";
            const isFailed = order.status === "failed";
            
            return (
              <div key={order.id} className="flex flex-col items-center gap-1 relative z-10">
                <button
                  onClick={() => !isCompleted && !isFailed && setExpandedOrderId(order.id)}
                  className={`w-6 h-6 rounded-full flex items-center justify-center text-[8px] font-extrabold border transition-all ${
                    isCompleted
                      ? "bg-emerald-500 border-emerald-400 text-white"
                      : isFailed
                      ? "bg-rose-600 border-rose-500 text-white"
                      : expandedOrderId === order.id
                      ? "bg-blue-600 border-blue-500 text-white animate-pulse"
                      : "bg-slate-800 border-slate-700 text-slate-300 hover:border-slate-500"
                  }`}
                >
                  {isCompleted ? <Check className="w-2.5 h-2.5" /> : isFailed ? <X className="w-2.5 h-2.5" /> : idx + 1}
                </button>
                <span className="text-[7px] text-slate-400 font-extrabold">Stop {idx + 1}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Stops list stack */}
      <div className="space-y-3.5">
        {data.orders.map((order, idx) => {
          const isExpanded = expandedOrderId === order.id;
          const isCompleted = order.status === "delivered" || order.status === "failed";
          
          return (
            <div
              key={order.id}
              className={`bg-slate-950 border rounded-2xl overflow-hidden transition-all duration-200 ${
                isCompleted 
                  ? "border-slate-900 opacity-60" 
                  : isExpanded 
                  ? "border-emerald-500/50" 
                  : "border-slate-800"
              }`}
            >
              {/* Header Stop tap */}
              <button
                onClick={() => !isCompleted && setExpandedOrderId(isExpanded ? null : order.id)}
                disabled={isCompleted}
                className="w-full p-4 flex items-center justify-between gap-4 text-left"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-extrabold shrink-0 ${
                      order.status === "delivered"
                        ? "bg-emerald-500 text-white"
                        : order.status === "failed"
                        ? "bg-rose-50 text-white"
                        : "bg-slate-800 text-slate-300"
                    }`}
                  >
                    {order.status === "delivered" ? (
                      <Check className="w-3.5 h-3.5" />
                    ) : order.status === "failed" ? (
                      <X className="w-3.5 h-3.5" />
                    ) : (
                      idx + 1
                    )}
                  </div>

                  <div className="min-w-0">
                    <h3 className="font-heading text-xs font-bold text-white truncate flex items-center gap-1.5">
                      {order.delivery_name}
                      <span className="text-[8px] font-mono text-slate-500 font-semibold">({order.order_number})</span>
                    </h3>
                    <p className="text-[9px] text-slate-400 truncate mt-0.5">
                      {order.delivery_address}
                    </p>
                  </div>
                </div>

                {!isCompleted && (
                  <div>
                    {isExpanded ? (
                      <ChevronUp className="w-4 h-4 text-slate-400" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-slate-400" />
                    )}
                  </div>
                )}
              </button>

              {/* Expanded details container */}
              {isExpanded && !isCompleted && (
                <div className="px-4 pb-4 border-t border-slate-900 pt-4 space-y-4 text-xs">
                  {/* Call and Direction shortcuts */}
                  <div className="grid grid-cols-2 gap-3.5">
                    <a
                      href={`tel:${order.delivery_phone}`}
                      className="py-2.5 bg-slate-900 hover:bg-slate-850 border border-slate-850 rounded-xl text-center font-extrabold uppercase text-[10px] text-white tracking-wider flex items-center justify-center gap-1.5"
                    >
                      <Phone className="w-3.5 h-3.5 text-emerald-400" /> Call Customer
                    </a>

                    <a
                      href={`https://www.google.com/maps/dir/?api=1&destination=${order.delivery_lat},${order.delivery_lng}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="py-2.5 bg-slate-900 hover:bg-slate-850 border border-slate-850 rounded-xl text-center font-extrabold uppercase text-[10px] text-white tracking-wider flex items-center justify-center gap-1.5"
                    >
                      <Map className="w-3.5 h-3.5 text-blue-400" /> Map Route
                    </a>
                  </div>

                  {/* Delivery detail logs */}
                  <div className="space-y-2">
                    <div className="bg-slate-900/40 rounded-xl p-3 border border-slate-900 space-y-1">
                      <div className="text-[9px] text-slate-500 font-extrabold uppercase tracking-wide">
                        Items Ordered
                      </div>
                      {order.order_items.map((item) => (
                        <div key={item.id} className="font-bold text-slate-300 flex justify-between">
                          <span>{item.product_name}</span>
                          <span className="text-emerald-400">x{item.quantity}</span>
                        </div>
                      ))}
                    </div>

                    <div className="bg-slate-900/40 rounded-xl p-3 border border-slate-900 space-y-1">
                      <div className="text-[9px] text-slate-500 font-extrabold uppercase tracking-wide">
                        Payment & Collect info
                      </div>
                      <div className="font-bold text-slate-300 flex justify-between uppercase text-[10px]">
                        <span>Method</span>
                        <span className="text-white">{order.payment_method}</span>
                      </div>
                      <div className="font-bold text-slate-300 flex justify-between text-[10px]">
                        <span>Amount to Collect</span>
                        <span className="text-emerald-400 font-extrabold">
                          ₹{order.total_paise / 100}
                        </span>
                      </div>
                    </div>

                    {order.special_instructions && (
                      <div className="p-3 bg-amber-950/20 border border-amber-900/30 rounded-xl text-[10px] text-amber-400 leading-relaxed">
                        <strong>Instructions:</strong> {order.special_instructions}
                      </div>
                    )}
                  </div>

                  {/* Photo Proof Upload Simulator */}
                  <div className="space-y-2">
                    <div className="text-[9px] text-slate-500 font-extrabold uppercase tracking-wide">
                      Delivery Validation Proof
                    </div>
                    {photoProofSelected[order.id] ? (
                      <div className="p-3 bg-emerald-950/20 border border-emerald-900/30 rounded-xl text-[10px] text-emerald-400 flex items-center gap-1.5 font-semibold">
                        <ShieldCheck className="w-4 h-4" /> Photo proof attached successfully
                      </div>
                    ) : (
                      <button
                        onClick={() => handleSimulatePhoto(order.id)}
                        className="w-full py-3.5 bg-slate-900 hover:bg-slate-850 border border-slate-850 rounded-xl text-center text-slate-400 font-bold flex items-center justify-center gap-2 border-dashed"
                      >
                        <Camera className="w-4 h-4" /> Tap to Capture Delivery Photo
                      </button>
                    )}
                  </div>

                  {/* OTP Verification Prompt */}
                  {showOtpPrompt === order.id && (
                    <div className="p-4 bg-slate-900 border border-emerald-900/40 rounded-xl space-y-3">
                      <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-400">
                        <Key className="w-4 h-4" /> Customer Verification OTP
                      </div>
                      <p className="text-[9px] text-slate-400">
                        Ask the customer for the delivery code (Simulate with: <strong className="text-white">1234</strong>)
                      </p>
                      <div className="flex gap-2">
                        <input
                          type="text"
                          maxLength={4}
                          placeholder="Enter 4-digit PIN"
                          value={otpInput}
                          onChange={(e) => {
                            setOtpInput(e.target.value);
                            setOtpError(false);
                          }}
                          className="flex-grow px-3.5 py-1.5 bg-slate-950 border border-slate-800 rounded-lg text-xs font-bold tracking-widest text-center text-white focus:outline-none focus:border-emerald-500/50"
                        />
                        <button
                          onClick={() => handleVerifyOtp(order.id)}
                          className="px-4 py-1.5 bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-[10px] uppercase rounded-lg"
                        >
                          Verify
                        </button>
                      </div>
                      {otpError && (
                        <p className="text-[9px] text-rose-400 font-bold">❌ Incorrect delivery verification OTP pin. Try again.</p>
                      )}
                    </div>
                  )}

                  {/* Complete actions buttons */}
                  {showOtpPrompt !== order.id && (
                    <div className="flex gap-2 pt-2 border-t border-slate-900">
                      <button
                        onClick={() => handleUpdateStop(order.id, "delivered")}
                        disabled={updatingId === order.id}
                        className="flex-grow py-3 bg-emerald-500 hover:bg-emerald-600 text-white font-heading font-extrabold text-[10px] uppercase tracking-wider rounded-xl transition-all shadow-md flex items-center justify-center gap-1.5"
                      >
                        {updatingId === order.id ? (
                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        ) : (
                          <Check className="w-3.5 h-3.5" />
                        )}
                        Complete Stop
                      </button>

                      <button
                        onClick={() => handleUpdateStop(order.id, "failed")}
                        disabled={updatingId === order.id}
                        className="px-4 py-3 bg-rose-950/30 hover:bg-rose-900/20 border border-rose-900/30 text-rose-400 font-heading font-extrabold text-[10px] uppercase tracking-wider rounded-xl transition-all"
                      >
                        Failed
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
