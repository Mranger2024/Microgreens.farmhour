"use client";

import React, { useEffect, useState } from "react";
import { Loader2, Truck, Plus, Check, Play, Navigation, AlertCircle } from "lucide-react";

interface DeliveryRun {
  id: string;
  run_date: string;
  zone: string;
  slot: string;
  partner_id: string | null;
  status: string;
  total_stops: number;
  total_distance_km: number | null;
  estimated_duration_min: number | null;
  optimized_route: string | null; // JSON string of ordered stops
  delivery_partners?: {
    partner_name: string;
    phone: string;
  };
}

interface Partner {
  id: string;
  partner_name: string;
  zone: string;
}

export default function AdminDeliveryRuns() {
  const [runs, setRuns] = useState<DeliveryRun[]>([]);
  const [partners, setPartners] = useState<Partner[]>([]);
  const [loading, setLoading] = useState(true);
  const [optimizingId, setOptimizingId] = useState<string | null>(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [creating, setCreating] = useState(false);

  // New run form state
  const [formData, setFormData] = useState({
    run_date: new Date().toISOString().split("T")[0],
    zone: "nellore",
    slot: "morning",
    partner_id: "",
  });

  async function loadData() {
    try {
      const [runsRes, partnersRes] = await Promise.all([
        fetch("/api/admin/delivery-runs"),
        fetch("/api/admin/partners"),
      ]);

      if (runsRes.ok && partnersRes.ok) {
        setRuns(await runsRes.json());
        setPartners(await partnersRes.json());
      }
    } catch (err) {
      console.error("Failed to load delivery runs:", err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  const handleCreateRun = async () => {
    setCreating(true);
    try {
      const res = await fetch("/api/admin/delivery-runs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          run_date: formData.run_date,
          zone: formData.zone,
          slot: formData.slot,
          partner_id: formData.partner_id || null,
        }),
      });

      if (res.ok) {
        setShowAddForm(false);
        loadData();
      }
    } catch (err) {
      console.error(err);
    } finally {
      setCreating(false);
    }
  };

  const handleOptimizeRoute = async (runId: string) => {
    setOptimizingId(runId);
    try {
      const res = await fetch(`/api/admin/delivery-runs/${runId}/optimize`, {
        method: "POST",
      });
      if (res.ok) {
        loadData();
      } else {
        const errData = await res.json();
        alert(errData.error || "Optimization failed");
      }
    } catch (err) {
      console.error(err);
    } finally {
      setOptimizingId(null);
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="font-heading text-2xl font-extrabold text-slate-800">
            Logistics & Route Optimization
          </h1>
          <p className="text-xs text-brand-textLight mt-1">
            Group orders into runs, assign delivery riders, and optimize routes using TSP 2-opt logic.
          </p>
        </div>

        <button
          onClick={() => setShowAddForm(true)}
          className="px-4 py-2.5 bg-[#0c2415] hover:bg-[#06180f] text-white text-xs font-heading font-extrabold uppercase tracking-wider rounded-xl transition-all shadow-md flex items-center gap-1.5 shrink-0 self-start md:self-auto"
        >
          <Plus className="w-4 h-4" /> Create Delivery Run
        </button>
      </div>

      {showAddForm && (
        <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-6 space-y-4 max-w-xl">
          <h3 className="font-heading text-sm font-extrabold text-slate-800 uppercase tracking-wider">
            New Delivery Dispatch Schedule
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wide">Run Date</label>
              <input
                type="date"
                value={formData.run_date}
                onChange={(e) => setFormData({ ...formData, run_date: e.target.value })}
                className="w-full px-3.5 py-2 border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wide">Delivery Zone</label>
              <select
                value={formData.zone}
                onChange={(e) => setFormData({ ...formData, zone: e.target.value, partner_id: "" })}
                className="w-full px-3.5 py-2 border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none"
              >
                <option value="nellore">Nellore</option>
                <option value="kavali">Kavali</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wide">Delivery Slot</label>
              <select
                value={formData.slot}
                onChange={(e) => setFormData({ ...formData, slot: e.target.value })}
                className="w-full px-3.5 py-2 border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none"
              >
                <option value="morning">Morning (6 AM - 9 AM)</option>
                <option value="evening">Evening (5 PM - 8 PM)</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wide">Assign Rider</label>
              <select
                value={formData.partner_id}
                onChange={(e) => setFormData({ ...formData, partner_id: e.target.value })}
                className="w-full px-3.5 py-2 border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none"
              >
                <option value="">Select Available Rider</option>
                {partners
                  .filter((p) => p.zone === formData.zone)
                  .map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.partner_name}
                    </option>
                  ))}
              </select>
            </div>
          </div>

          <div className="flex gap-2 pt-2">
            <button
              onClick={handleCreateRun}
              disabled={creating}
              className="px-4 py-2 bg-brand-primary text-white text-xs font-bold rounded-xl transition-all shadow-md flex items-center gap-1"
            >
              {creating ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Check className="w-3.5 h-3.5" />} Create
            </button>
            <button
              onClick={() => setShowAddForm(false)}
              className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs font-bold rounded-xl transition-all"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {loading ? (
        <div className="flex flex-col items-center justify-center min-h-[40vh] gap-3">
          <Loader2 className="w-8 h-8 text-brand-primary animate-spin" />
          <p className="text-xs font-heading font-extrabold tracking-widest text-brand-textLight uppercase">
            Loading logistics dispatch logs...
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          {runs.map((run) => {
            const stopsList = run.optimized_route ? JSON.parse(run.optimized_route) : [];
            return (
              <div
                key={run.id}
                className="bg-white rounded-3xl border border-slate-100 shadow-sm p-6 space-y-6"
              >
                {/* Header detail */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex flex-wrap items-center gap-3">
                    <div className="p-2.5 bg-emerald-50 rounded-xl text-brand-primary border border-emerald-100">
                      <Truck className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-heading text-sm font-extrabold text-slate-800 uppercase tracking-wider flex items-center gap-2">
                        {run.zone} Zone Run
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-[8px] font-extrabold uppercase tracking-wider ${
                            run.status === "completed"
                              ? "bg-emerald-50 text-emerald-700 border border-emerald-100"
                              : run.status === "in_progress"
                              ? "bg-blue-50 text-blue-700 border border-blue-100"
                              : "bg-amber-50 text-amber-700 border border-amber-100"
                          }`}
                        >
                          {run.status}
                        </span>
                      </h3>
                      <p className="text-[10px] text-slate-400 font-semibold mt-0.5">
                        Date: {run.run_date} | Slot:{" "}
                        <span className="uppercase text-slate-600 font-bold">{run.slot}</span>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    {/* Optimize route trigger */}
                    {run.status === "pending" && (
                      <button
                        onClick={() => handleOptimizeRoute(run.id)}
                        disabled={optimizingId === run.id}
                        className="px-4 py-2 bg-brand-primary hover:bg-[#06180f] text-white text-xs font-bold rounded-xl transition-all shadow-md flex items-center gap-1.5"
                      >
                        {optimizingId === run.id ? (
                          <>
                            <Loader2 className="w-3.5 h-3.5 animate-spin" /> Optimizing...
                          </>
                        ) : (
                          <>
                            <Play className="w-3.5 h-3.5" /> Optimize Route
                          </>
                        )}
                      </button>
                    )}

                    {run.status !== "pending" && (
                      <div className="text-right">
                        <div className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">Metrics</div>
                        <div className="text-xs font-extrabold text-slate-800">
                          {run.total_stops} stops • {run.total_distance_km} km • {run.estimated_duration_min} min
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Driver information */}
                <div className="text-xs bg-slate-50/50 rounded-2xl p-4 border border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block">Assigned Rider</span>
                    <strong className="text-slate-800">
                      {run.delivery_partners?.partner_name || "Unassigned"}
                    </strong>
                    {run.delivery_partners?.phone && (
                      <span className="text-slate-500 font-semibold ml-1.5">
                        ({run.delivery_partners.phone})
                      </span>
                    )}
                  </div>

                  {run.id && run.status === "assigned" && (
                    <span className="text-[10px] font-extrabold text-brand-primary bg-emerald-50 border border-emerald-100 px-3 py-1 rounded-full uppercase tracking-wider flex items-center gap-1">
                      <Navigation className="w-3 h-3" /> Ready for dispatch
                    </span>
                  )}
                </div>

                {/* Stops sequence (Optimized route layout) */}
                {stopsList.length > 0 && (
                  <div className="space-y-3">
                    <h4 className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">
                      Optimized Stops Sequence
                    </h4>
                    <div className="flex flex-col gap-2.5">
                      {stopsList.map((stop: any, index: number) => (
                        <div
                          key={stop.orderId}
                          className="flex items-center gap-3.5 text-xs font-semibold"
                        >
                          <div className="w-6 h-6 rounded-full bg-brand-primary text-white flex items-center justify-center text-[10px] font-extrabold shrink-0">
                            {index + 1}
                          </div>
                          <div className="flex-grow text-slate-700 min-w-0 truncate">
                            {stop.address}
                          </div>
                          <div className="text-[10px] text-slate-400 font-mono">
                            {stop.lat.toFixed(4)}, {stop.lng.toFixed(4)}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {stopsList.length === 0 && (
                  <div className="text-xs text-slate-400 font-semibold flex items-center gap-1.5">
                    <AlertCircle className="w-4 h-4 text-slate-400" />
                    Run path sequence has not been computed yet. Click "Optimize Route" to assign order flows.
                  </div>
                )}
              </div>
            );
          })}

          {runs.length === 0 && (
            <div className="bg-white border border-slate-100 rounded-3xl p-12 text-center text-slate-400 font-semibold text-xs">
              No delivery schedules generated yet.
            </div>
          )}
        </div>
      )}
    </div>
  );
}
