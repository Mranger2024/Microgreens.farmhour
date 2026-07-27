"use client";

import React, { useEffect, useState } from "react";
import {
  Loader2,
  Search,
  User,
  Phone,
  Mail,
  MapPin,
  Calendar,
  Sparkles,
  CheckCircle2,
  XCircle,
  HelpCircle,
  Clipboard,
  X,
  Clock,
  ExternalLink
} from "lucide-react";

interface Subscriber {
  id: string;
  name: string;
  phone: string;
  email: string;
  address: string;
  plan_name: string;
  price_paise: number;
  preferred_days: string[];
  preferred_slot: string;
  deliveries_completed: number;
  deliveries_left: number;
  next_delivery: string;
  customization_notes: string;
  status: string;
  created_at: string;
}

export default function AdminSubscribers() {
  const [subscribers, setSubscribers] = useState<Subscriber[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSub, setSelectedSub] = useState<Subscriber | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  async function loadSubscribers() {
    try {
      const res = await fetch("/api/admin/subscribers");
      if (res.ok) {
        setSubscribers(await res.json());
      }
    } catch (err) {
      console.error("Failed to load subscribers:", err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadSubscribers();
  }, []);

  const handleCopyAddress = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const filteredSubs = subscribers.filter(
    (sub) =>
      sub.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      sub.plan_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      sub.phone.includes(searchQuery)
  );

  return (
    <div className="space-y-8 relative">
      {/* Header section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="font-heading text-2xl font-extrabold text-slate-800">
            Subscribers Registry
          </h1>
          <p className="text-xs text-brand-textLight mt-1">
            Track individual customer profiles, specific delivery notes, scheduling plans, and remaining quotas.
          </p>
        </div>

        {/* Search bar */}
        <div className="relative w-full md:w-72 shrink-0">
          <input
            type="text"
            placeholder="Search by name, plan, or phone..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-white border border-slate-200/80 rounded-xl text-xs font-semibold focus:outline-none focus:border-brand-primary/40 focus:ring-1 focus:ring-brand-primary/10 transition-all placeholder:text-slate-400"
          />
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
        </div>
      </div>

      {loading ? (
        <div className="flex flex-col items-center justify-center min-h-[40vh] gap-3">
          <Loader2 className="w-8 h-8 text-brand-primary animate-spin" />
          <p className="text-xs font-heading font-extrabold tracking-widest text-brand-textLight uppercase">
            Syncing subscribers...
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {/* Horizontal List Table/Grid */}
          <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-slate-50 flex items-center justify-between bg-slate-50/20">
              <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">
                Showing {filteredSubs.length} registered subscribers
              </span>
            </div>

            <div className="divide-y divide-slate-100">
              {filteredSubs.map((sub) => {
                const total = sub.deliveries_completed + sub.deliveries_left;
                const percent = total > 0 ? (sub.deliveries_completed / total) * 100 : 0;

                return (
                  <div
                    key={sub.id}
                    onClick={() => setSelectedSub(sub)}
                    className="flex flex-col lg:flex-row lg:items-center justify-between p-6 gap-6 hover:bg-slate-50/40 cursor-pointer transition-colors duration-150"
                  >
                    {/* Basic details */}
                    <div className="flex items-center gap-4 min-w-[240px]">
                      <div className="w-10 h-10 rounded-full bg-emerald-50 text-brand-primary flex items-center justify-center font-bold text-sm shrink-0 border border-emerald-100">
                        {sub.name.split(" ").map(n => n[0]).join("")}
                      </div>
                      <div>
                        <h3 className="text-xs font-extrabold text-slate-800 flex items-center gap-2">
                          {sub.name}
                          <span
                            className={`px-2 py-0.5 rounded-full text-[8px] font-extrabold uppercase tracking-wider ${
                              sub.status === "active"
                                ? "bg-emerald-50 text-emerald-700 border border-emerald-100"
                                : "bg-rose-50 text-rose-700 border border-rose-100"
                            }`}
                          >
                            {sub.status}
                          </span>
                        </h3>
                        <p className="text-[10px] text-slate-400 font-semibold mt-0.5 flex items-center gap-1">
                          <Phone className="w-3 h-3" /> {sub.phone}
                        </p>
                      </div>
                    </div>

                    {/* Subscription details */}
                    <div className="flex-1 min-w-[200px]">
                      <div className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">Plan & Pricing</div>
                      <div className="text-xs font-extrabold text-slate-700 mt-0.5">
                        {sub.plan_name}
                      </div>
                      <p className="text-[10px] text-slate-500 font-semibold mt-0.5">
                        ₹{sub.price_paise / 100} per month
                      </p>
                    </div>

                    {/* Preferences */}
                    <div className="min-w-[150px]">
                      <div className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">Preferred Slots</div>
                      <div className="text-xs font-semibold text-slate-700 mt-0.5 flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-brand-primary" />
                        <span className="capitalize">{sub.preferred_slot}</span>
                      </div>
                      <p className="text-[9px] text-slate-500 font-extrabold uppercase tracking-wider mt-0.5">
                        {sub.preferred_days.join(", ")}
                      </p>
                    </div>

                    {/* Quota bar */}
                    <div className="min-w-[180px]">
                      <div className="flex justify-between items-center text-[9px] font-bold text-slate-400 uppercase tracking-wider">
                        <span>Progress</span>
                        <span className="text-slate-600 font-extrabold">{sub.deliveries_completed}/{total} sent</span>
                      </div>
                      <div className="w-full bg-slate-100 rounded-full h-1.5 mt-1.5 overflow-hidden">
                        <div
                          className="bg-brand-primary h-1.5 rounded-full transition-all duration-300"
                          style={{ width: `${percent}%` }}
                        />
                      </div>
                      <p className="text-[9px] text-slate-400 font-semibold mt-1">
                        Next: <span className="text-slate-600 font-bold">{sub.next_delivery}</span>
                      </p>
                    </div>

                    {/* Action */}
                    <div className="flex justify-end self-end lg:self-auto shrink-0">
                      <button className="px-4 py-2 border border-slate-200 hover:border-brand-primary hover:text-brand-primary text-slate-500 text-[10px] font-bold rounded-xl transition-all flex items-center gap-1">
                        View Details <ExternalLink className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                );
              })}

              {filteredSubs.length === 0 && (
                <div className="p-12 text-center text-slate-400 font-semibold text-xs">
                  No subscribers match your search filter.
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Modal Profile Card Popup */}
      {selectedSub && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl border border-slate-100 shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto transform scale-100 transition-all duration-200 flex flex-col">
            {/* Modal Header */}
            <div className="p-6 border-b border-slate-100 flex items-center justify-between sticky top-0 bg-white z-10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-emerald-50 text-brand-primary flex items-center justify-center font-bold text-sm border border-emerald-100">
                  {selectedSub.name.split(" ").map(n => n[0]).join("")}
                </div>
                <div>
                  <h3 className="font-heading text-sm font-extrabold text-slate-800 flex items-center gap-2">
                    {selectedSub.name}
                    <span
                      className={`px-2 py-0.5 rounded-full text-[8px] font-extrabold uppercase tracking-wider ${
                        selectedSub.status === "active"
                          ? "bg-emerald-50 text-emerald-700 border border-emerald-100"
                          : "bg-rose-50 text-rose-700 border border-rose-100"
                      }`}
                    >
                      {selectedSub.status}
                    </span>
                  </h3>
                  <p className="text-[10px] text-slate-400 font-semibold">
                    Joined: {new Date(selectedSub.created_at).toLocaleDateString("en-IN")}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setSelectedSub(null)}
                className="p-2 hover:bg-slate-100 rounded-full text-slate-400 hover:text-slate-600 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 space-y-6 flex-grow">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Person details */}
                <div className="space-y-4">
                  <h4 className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">
                    Contact & Person Details
                  </h4>
                  <div className="space-y-3 text-xs bg-slate-50/50 border border-slate-100 rounded-2xl p-4">
                    <div className="flex items-center gap-2.5 text-slate-600">
                      <User className="w-4 h-4 text-brand-primary" />
                      <span className="font-semibold">{selectedSub.name}</span>
                    </div>
                    <div className="flex items-center gap-2.5 text-slate-600">
                      <Phone className="w-4 h-4 text-brand-primary" />
                      <span className="font-semibold">{selectedSub.phone}</span>
                    </div>
                    <div className="flex items-center gap-2.5 text-slate-600">
                      <Mail className="w-4 h-4 text-brand-primary" />
                      <span className="font-semibold break-all">{selectedSub.email}</span>
                    </div>
                  </div>
                </div>

                {/* Subscription specifications */}
                <div className="space-y-4">
                  <h4 className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">
                    Subscription Type
                  </h4>
                  <div className="space-y-3 text-xs bg-slate-50/50 border border-slate-100 rounded-2xl p-4">
                    <div className="flex justify-between items-center">
                      <span className="text-slate-500 font-bold">Plan</span>
                      <strong className="text-slate-800 font-extrabold">{selectedSub.plan_name}</strong>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-slate-500 font-bold">Billing Price</span>
                      <strong className="text-slate-800 font-bold">₹{selectedSub.price_paise / 100} / month</strong>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-slate-500 font-bold">Rotations Schedule</span>
                      <strong className="text-brand-primary uppercase font-extrabold text-[9px] tracking-wider bg-emerald-50 px-2 py-0.5 rounded border border-emerald-100">
                        {selectedSub.preferred_days.join(", ")}
                      </strong>
                    </div>
                  </div>
                </div>
              </div>

              {/* Delivery progress & stats */}
              <div className="space-y-4">
                <h4 className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">
                  Delivery Details & Quota
                </h4>
                <div className="grid grid-cols-3 gap-3 text-center text-xs bg-slate-50/50 border border-slate-100 rounded-2xl p-4">
                  <div>
                    <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block">Deliveries Sent</span>
                    <strong className="text-emerald-700 text-sm font-extrabold mt-0.5 block flex items-center justify-center gap-1">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" /> {selectedSub.deliveries_completed} stops
                    </strong>
                  </div>
                  <div>
                    <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block">Remaining Quota</span>
                    <strong className="text-slate-700 text-sm font-extrabold mt-0.5 block flex items-center justify-center gap-1">
                      <Clock className="w-4 h-4 text-brand-primary" /> {selectedSub.deliveries_left} stops
                    </strong>
                  </div>
                  <div>
                    <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block">Next Delivery</span>
                    <strong className="text-slate-700 text-sm font-extrabold mt-0.5 block flex items-center justify-center gap-1">
                      <Calendar className="w-4 h-4 text-amber-500" /> {selectedSub.next_delivery}
                    </strong>
                  </div>
                </div>
              </div>

              {/* Delivery Address */}
              <div className="space-y-4">
                <h4 className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">
                  Delivery Address
                </h4>
                <div className="flex gap-4 items-start text-xs bg-slate-50/50 border border-slate-100 rounded-2xl p-4">
                  <MapPin className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
                  <div className="flex-grow font-semibold text-slate-700">
                    {selectedSub.address}
                  </div>
                  <button
                    onClick={() => handleCopyAddress(selectedSub.address, selectedSub.id)}
                    className="p-1.5 bg-white border border-slate-200/80 hover:border-brand-primary text-slate-400 hover:text-brand-primary rounded-lg transition-all shrink-0 flex items-center gap-1"
                    title="Copy address"
                  >
                    <Clipboard className="w-3.5 h-3.5" />
                    <span className="text-[9px] font-bold">
                      {copiedId === selectedSub.id ? "Copied" : "Copy"}
                    </span>
                  </button>
                </div>
              </div>

              {/* Customization and special notes */}
              <div className="space-y-4">
                <h4 className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">
                  Special Notes & Customization Instructions
                </h4>
                <div className="flex gap-3 bg-brand-bg border border-brand-primary/10 rounded-2xl p-4 text-xs font-semibold text-slate-700">
                  <Sparkles className="w-5 h-5 text-brand-primary shrink-0 mt-0.5" />
                  <div>
                    <h5 className="font-extrabold text-brand-primary text-[10px] uppercase tracking-wider mb-0.5">
                      Rider & Harvester Instructions
                    </h5>
                    <p className="italic text-slate-600 mt-0.5">
                      "{selectedSub.customization_notes}"
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-6 border-t border-slate-100 flex justify-end">
              <button
                onClick={() => setSelectedSub(null)}
                className="px-5 py-2.5 bg-brand-primary hover:bg-[#06180f] text-white text-xs font-heading font-extrabold uppercase tracking-wider rounded-xl transition-all shadow-md"
              >
                Close Profile
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
