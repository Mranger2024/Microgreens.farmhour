"use client";

import React, { useEffect, useState } from "react";
import {
  Loader2,
  Truck,
  Calendar,
  MapPin,
  ChevronRight,
  HelpCircle,
  ToggleLeft,
  ToggleRight,
  DollarSign,
  TrendingUp,
  Wallet,
  ShieldCheck,
  Star
} from "lucide-react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";

interface Run {
  id: string;
  run_date: string;
  zone: string;
  slot: string;
  status: string;
  total_stops: number;
}

export default function DeliveryPartnerDashboard() {
  const [runs, setRuns] = useState<Run[]>([]);
  const [partnerName, setPartnerName] = useState<string>("");
  const [loading, setLoading] = useState(true);
  const [isOnline, setIsOnline] = useState(true);
  const supabase = createClient();

  useEffect(() => {
    async function loadAssignedRuns() {
      try {
        const { data: { user } } = await supabase.auth.getUser();
        
        // Mock fallback if user session is absent in dev mode
        const isMock = document.cookie.includes("mock_session=true") || window.location.search.includes("mock=true");
        if (isMock) {
          setPartnerName("Kiran Dev");
          setRuns([
            {
              id: "run-1",
              run_date: new Date().toISOString().split("T")[0],
              zone: "nellore",
              slot: "morning",
              status: "assigned",
              total_stops: 4
            },
            {
              id: "run-mock-completed",
              run_date: new Date(Date.now() - 86400000).toISOString().split("T")[0],
              zone: "nellore",
              slot: "morning",
              status: "completed",
              total_stops: 6
            }
          ]);
          setLoading(false);
          return;
        }

        if (!user) return;

        // Fetch partner profile details
        const { data: profile } = await supabase
          .from("profiles")
          .select("full_name")
          .eq("id", user.id)
          .single();

        if (profile) {
          setPartnerName(profile.full_name || "Delivery Partner");
        }

        // Fetch partner ID
        const { data: partner } = await supabase
          .from("delivery_partners")
          .select("id")
          .eq("profile_id", user.id)
          .single();

        if (partner) {
          // Fetch runs assigned to this partner
          const { data: assignedRuns } = await supabase
            .from("delivery_runs")
            .select("id, run_date, zone, slot, status, total_stops")
            .eq("partner_id", partner.id)
            .order("run_date", { ascending: false });

          if (assignedRuns) {
            setRuns(assignedRuns);
          }
        }
      } catch (err) {
        console.error("Failed to load partner runs:", err);
      } finally {
        setLoading(false);
      }
    }

    loadAssignedRuns();
  }, []);

  // Calculate stats based on mock/real runs
  const completedRunsCount = runs.filter(r => r.status === "completed").length;
  const activeRunsCount = runs.filter(r => r.status !== "completed").length;
  
  // Earnings formula: ₹40 base payout per completed stop + flat ₹100 daily shift incentive
  const totalCompletedStops = runs.filter(r => r.status === "completed").reduce((sum, r) => sum + r.total_stops, 0);
  const todayEarnings = (totalCompletedStops * 40) + (completedRunsCount > 0 ? 100 : 0);
  const codWalletAmount = totalCompletedStops * 149; // Simulated cash collected (e.g. ₹149 average COD)

  return (
    <div className="space-y-6">
      {/* Rider Status Header */}
      <div className="bg-slate-950 border border-slate-800/80 rounded-2xl p-4 flex items-center justify-between shadow-lg">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className={`w-9 h-9 rounded-full bg-slate-800 flex items-center justify-center font-extrabold text-sm border ${isOnline ? "border-emerald-500" : "border-slate-600"}`}>
              {partnerName.split(" ").map(n => n[0]).join("")}
            </div>
            {isOnline && (
              <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 border-2 border-slate-950 rounded-full animate-pulse" />
            )}
          </div>
          <div>
            <h1 className="font-heading text-xs font-extrabold text-white">
              {partnerName}
            </h1>
            <p className="text-[9px] text-slate-400 font-bold uppercase tracking-wider flex items-center gap-1 mt-0.5">
              Role: Rider • <span className={isOnline ? "text-emerald-400" : "text-slate-500"}>{isOnline ? "Online" : "Offline"}</span>
            </p>
          </div>
        </div>

        {/* Online Shift Switch */}
        <button
          onClick={() => setIsOnline(!isOnline)}
          className="transition-transform active:scale-95 focus:outline-none"
        >
          {isOnline ? (
            <ToggleRight className="w-9 h-9 text-emerald-500" />
          ) : (
            <ToggleLeft className="w-9 h-9 text-slate-500" />
          )}
        </button>
      </div>

      {/* Rider Statistics Cards */}
      <div className="grid grid-cols-3 gap-3">
        {/* Earnings Card */}
        <div className="bg-slate-950 border border-slate-800 rounded-xl p-3 text-center space-y-1">
          <span className="text-[8px] font-bold text-slate-500 uppercase tracking-wider block">Earnings</span>
          <div className="text-xs font-extrabold text-emerald-400 flex items-center justify-center gap-0.5">
            ₹{todayEarnings}
          </div>
          <p className="text-[7px] text-slate-500 font-semibold block">Today's Payout</p>
        </div>

        {/* Cash Wallet Card */}
        <div className="bg-slate-950 border border-slate-800 rounded-xl p-3 text-center space-y-1">
          <span className="text-[8px] font-bold text-slate-500 uppercase tracking-wider block">COD Wallet</span>
          <div className="text-xs font-extrabold text-white flex items-center justify-center gap-0.5">
            ₹{codWalletAmount}
          </div>
          <p className="text-[7px] text-slate-500 font-semibold block">Cash to Deposit</p>
        </div>

        {/* Fleet Rating Card */}
        <div className="bg-slate-950 border border-slate-800 rounded-xl p-3 text-center space-y-1">
          <span className="text-[8px] font-bold text-slate-500 uppercase tracking-wider block">Rating</span>
          <div className="text-xs font-extrabold text-amber-400 flex items-center justify-center gap-0.5">
            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" /> 5.0
          </div>
          <p className="text-[7px] text-slate-500 font-semibold block">Excellent Fleet</p>
        </div>
      </div>

      {/* Online Notice / Offline Alert */}
      {!isOnline && (
        <div className="p-4 bg-amber-950/20 border border-amber-900/30 rounded-xl text-center text-[10px] text-amber-400 font-semibold leading-relaxed">
          🚨 You are currently OFFLINE. Go online to receive delivery route schedules and notifications.
        </div>
      )}

      {/* Assigned Delivery Runs */}
      {isOnline && (
        <div className="space-y-3.5">
          <h3 className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider pl-1">
            Assigned Tasks ({activeRunsCount} Active, {completedRunsCount} Done)
          </h3>

          {loading ? (
            <div className="flex flex-col items-center justify-center py-12 gap-2.5">
              <Loader2 className="w-7 h-7 text-emerald-400 animate-spin" />
              <p className="text-[9px] font-heading font-extrabold tracking-widest text-slate-500 uppercase">
                Loading runs...
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {runs.map((run) => (
                <Link
                  key={run.id}
                  href={`/delivery/run/${run.id}`}
                  className={`block bg-slate-950 border rounded-2xl p-5 transition-all space-y-4 ${
                    run.status === "completed"
                      ? "border-slate-900 opacity-60 hover:border-slate-800"
                      : "border-slate-800 hover:border-emerald-500/40"
                  }`}
                >
                  <div className="flex justify-between items-start">
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-xl border ${
                        run.status === "completed"
                          ? "bg-slate-900 text-slate-500 border-slate-850"
                          : "bg-emerald-950/60 text-emerald-400 border-emerald-900/40"
                      }`}>
                        <Truck className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="font-heading text-xs font-extrabold text-white uppercase tracking-wider flex items-center gap-1.5">
                          {run.zone} Zone Run
                        </h3>
                        <p className="text-[9px] text-slate-400 font-semibold mt-0.5">
                          Slot: <span className="uppercase text-slate-300 font-bold">{run.slot}</span>
                        </p>
                      </div>
                    </div>

                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[8px] font-extrabold uppercase tracking-wider ${
                        run.status === "completed"
                          ? "bg-emerald-950/60 text-emerald-400 border border-emerald-900/40"
                          : "bg-amber-950/60 text-amber-400 border border-amber-900/40"
                      }`}
                    >
                      {run.status}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-3 bg-slate-900/40 border border-slate-900 rounded-xl p-3 text-[10px] text-slate-400">
                    <div className="flex items-center gap-1.5 font-semibold">
                      <Calendar className="w-3.5 h-3.5 text-slate-500" /> {run.run_date}
                    </div>
                    <div className="flex items-center gap-1.5 font-semibold justify-end">
                      <MapPin className="w-3.5 h-3.5 text-slate-500" /> {run.total_stops} Stops
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-[10px] font-extrabold text-emerald-400 uppercase tracking-wider pt-1">
                    <span>{run.status === "completed" ? "Review Completed Run" : "Start Navigation & Deliver"}</span>
                    <ChevronRight className="w-4 h-4 animate-pulse" />
                  </div>
                </Link>
              ))}

              {runs.length === 0 && (
                <div className="bg-slate-950 border border-slate-800 rounded-2xl p-8 text-center text-slate-400 font-semibold text-xs flex flex-col items-center gap-2">
                  <HelpCircle className="w-8 h-8 text-slate-600" />
                  No delivery runs assigned to you yet.
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
