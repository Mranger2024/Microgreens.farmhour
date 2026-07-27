"use client";

import React, { useEffect, useState } from "react";
import { Loader2, Plus, Star, MapPin, Check, ShieldAlert } from "lucide-react";

interface Partner {
  id: string;
  partner_name: string;
  phone: string;
  vehicle_type: string;
  zone: string;
  max_deliveries: number;
  is_active: boolean;
  is_available: boolean;
  rating: number;
  total_deliveries: number;
}

export default function AdminPartners() {
  const [partners, setPartners] = useState<Partner[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAddForm, setShowAddForm] = useState(false);
  const [creating, setCreating] = useState(false);

  // New partner state
  const [formData, setFormData] = useState({
    partner_name: "",
    phone: "",
    vehicle_type: "bike",
    zone: "nellore",
    max_deliveries: 20,
  });

  async function loadPartners() {
    try {
      const res = await fetch("/api/admin/partners");
      if (res.ok) {
        setPartners(await res.json());
      }
    } catch (err) {
      console.error("Failed to load partners:", err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadPartners();
  }, []);

  const handleCreatePartner = async () => {
    setCreating(true);
    try {
      const res = await fetch("/api/admin/partners", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setShowAddForm(false);
        loadPartners();
      }
    } catch (err) {
      console.error(err);
    } finally {
      setCreating(false);
    }
  };

  const handleToggleState = async (partner: Partner, key: "is_active" | "is_available") => {
    try {
      await fetch("/api/admin/partners", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: partner.id,
          [key]: !partner[key],
        }),
      });
      loadPartners();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="font-heading text-2xl font-extrabold text-slate-800">
            Delivery Partner Fleet
          </h1>
          <p className="text-xs text-brand-textLight mt-1">
            Register delivery agents, toggle availability status, and review rating logs.
          </p>
        </div>

        <button
          onClick={() => setShowAddForm(true)}
          className="px-4 py-2.5 bg-brand-primary hover:bg-[#06180f] text-white text-xs font-heading font-extrabold uppercase tracking-wider rounded-xl transition-all shadow-md flex items-center gap-1.5 shrink-0 self-start md:self-auto"
        >
          <Plus className="w-4 h-4" /> Add Partner
        </button>
      </div>

      {showAddForm && (
        <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-6 space-y-4 max-w-xl">
          <h3 className="font-heading text-sm font-extrabold text-slate-800 uppercase tracking-wider">
            Register Delivery Rider
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Partner Name"
              value={formData.partner_name}
              onChange={(e) => setFormData({ ...formData, partner_name: e.target.value })}
              className="px-3.5 py-2 border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none"
            />
            <input
              type="text"
              placeholder="Phone Number"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className="px-3.5 py-2 border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none"
            />
            <select
              value={formData.vehicle_type}
              onChange={(e) => setFormData({ ...formData, vehicle_type: e.target.value })}
              className="px-3.5 py-2 border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none"
            >
              <option value="bike">Motorcycle / Bike</option>
              <option value="cycle">Bicycle</option>
              <option value="auto">Electric Auto</option>
            </select>
            <select
              value={formData.zone}
              onChange={(e) => setFormData({ ...formData, zone: e.target.value })}
              className="px-3.5 py-2 border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none"
            >
              <option value="nellore">Nellore</option>
              <option value="kavali">Kavali</option>
            </select>
          </div>

          <div className="flex gap-2">
            <button
              onClick={handleCreatePartner}
              disabled={creating}
              className="px-4 py-2 bg-brand-primary text-white text-xs font-bold rounded-xl transition-all shadow-md flex items-center gap-1"
            >
              {creating ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Check className="w-3.5 h-3.5" />} Save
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
            Loading partner fleet...
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {partners.map((partner) => (
            <div
              key={partner.id}
              className={`bg-white rounded-3xl border shadow-sm p-6 flex flex-col justify-between gap-6 transition-all ${
                partner.is_active ? "border-slate-100" : "border-rose-100 bg-rose-50/10"
              }`}
            >
              <div className="space-y-4">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-heading text-sm font-extrabold text-slate-800">
                      {partner.partner_name}
                    </h3>
                    <p className="text-[10px] text-slate-400 font-semibold mt-0.5">
                      Phone: {partner.phone} | Vehicle: <span className="uppercase text-slate-600">{partner.vehicle_type}</span>
                    </p>
                  </div>

                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[8px] font-extrabold uppercase tracking-wider ${
                      partner.is_available
                        ? "bg-emerald-50 text-emerald-700 border border-emerald-100"
                        : "bg-amber-50 text-amber-700 border border-amber-100"
                    }`}
                  >
                    {partner.is_available ? "Available" : "Busy"}
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-2.5 bg-slate-50/50 rounded-2xl p-4 border border-slate-100 text-center text-xs">
                  <div>
                    <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block">Zone</span>
                    <strong className="text-slate-700 uppercase flex items-center justify-center gap-0.5 mt-0.5">
                      <MapPin className="w-3.5 h-3.5 text-brand-primary" /> {partner.zone}
                    </strong>
                  </div>

                  <div>
                    <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block">Rating</span>
                    <strong className="text-slate-700 flex items-center justify-center gap-0.5 mt-0.5">
                      <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" /> {(partner.rating ?? 5.0).toFixed(1)}
                    </strong>
                  </div>

                  <div>
                    <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block">Completed</span>
                    <strong className="text-slate-700 mt-0.5 block">{partner.total_deliveries} stops</strong>
                  </div>
                </div>
              </div>

              {/* Status toggles */}
              <div className="flex gap-2 pt-2 border-t border-slate-50">
                <button
                  onClick={() => handleToggleState(partner, "is_available")}
                  className={`flex-grow py-2 border text-[10px] font-bold rounded-xl transition-all ${
                    partner.is_available
                      ? "bg-amber-50 border-amber-100 text-amber-600 hover:bg-amber-100"
                      : "bg-emerald-50 border-emerald-100 text-emerald-600 hover:bg-emerald-100"
                  }`}
                >
                  {partner.is_available ? "Set Busy" : "Set Available"}
                </button>

                <button
                  onClick={() => handleToggleState(partner, "is_active")}
                  className={`px-3 py-2 text-[10px] font-bold rounded-xl transition-all border ${
                    partner.is_active
                      ? "bg-rose-50 border-rose-100 text-rose-600 hover:bg-rose-100"
                      : "bg-emerald-50 border-emerald-100 text-emerald-600 hover:bg-emerald-100"
                  }`}
                >
                  {partner.is_active ? "Suspend" : "Activate"}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
