"use client";

import React, { useState } from "react";
import { Mail, Phone, MapPin, Send, MessageSquare } from "lucide-react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "General Inquiry",
    message: "",
  });

  const [formState, setFormState] = useState<"idle" | "submitting" | "success">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormState("submitting");
    setTimeout(() => {
      setFormState("success");
    }, 1500);
  };

  const handleReset = () => {
    setFormData({ name: "", email: "", phone: "", subject: "General Inquiry", message: "" });
    setFormState("idle");
  };

  return (
    <div className="py-12 md:py-20 bg-brand-bg min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-bold text-brand-primary uppercase tracking-widest bg-brand-primary/10 px-3 py-1 rounded-full">
            Get In Touch
          </span>
          <h1 className="font-heading text-4xl sm:text-5xl font-extrabold text-brand-textDark">
            Contact Our Harvest Team
          </h1>
          <p className="text-sm text-brand-textLight">
            Have questions about subscriptions or local farm slots? Reach out, and we will respond in hours.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-16">
          {/* Info cards (Left) */}
          <div className="lg:col-span-5 space-y-8">
            <h2 className="font-heading text-2xl font-extrabold text-brand-textDark">
              Operational Details
            </h2>
            <p className="text-xs sm:text-sm text-brand-textLight leading-relaxed">
              We cultivate and deliver directly in Nellore and Kavali to ensure the shortest transit time. Our farm team operates daily between 6:00 AM and 8:00 PM.
            </p>

            <div className="space-y-6">
              {/* Nellore location card */}
              <div className="p-5 bg-white rounded-3xl border border-slate-100 shadow-sm flex items-start gap-4">
                <div className="p-3 bg-brand-secondaryLight/50 text-brand-primary rounded-xl shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-heading text-sm font-extrabold text-brand-textDark">Nellore Main Farm Hub</h3>
                  <p className="text-xs text-brand-textLight mt-1 leading-relaxed">
                    Mini Bypass Road, near Magunta Layout, Nellore, AP - 524003
                  </p>
                </div>
              </div>

              {/* Kavali location card */}
              <div className="p-5 bg-white rounded-3xl border border-slate-100 shadow-sm flex items-start gap-4">
                <div className="p-3 bg-brand-secondaryLight/50 text-brand-primary rounded-xl shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-heading text-sm font-extrabold text-brand-textDark">Kavali Distribution Hub</h3>
                  <p className="text-xs text-brand-textLight mt-1 leading-relaxed">
                    GNT Road, near Janatha Pet, Kavali, AP - 524201
                  </p>
                </div>
              </div>

              {/* Telephone card */}
              <div className="p-5 bg-white rounded-3xl border border-slate-100 shadow-sm flex items-start gap-4">
                <div className="p-3 bg-brand-secondaryLight/50 text-brand-primary rounded-xl shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-heading text-sm font-extrabold text-brand-textDark">WhatsApp & Calls</h3>
                  <p className="text-xs text-brand-textLight mt-1 leading-relaxed">
                    <div className="flex flex-col  gap-1">
                      <a href="tel:+918688440114" className="hover:text-brand-secondary transition-colors">
                        +91 86884 40114
                      </a>
                      <a href="tel:+916303101409" className="hover:text-brand-secondary transition-colors">
                        +91 63031 01409
                      </a>
                    </div>
                    <br />
                    Available 9:00 AM to 6:00 PM, Mon-Sat
                  </p>
                </div>
              </div>

              {/* Email card */}
              <div className="p-5 bg-white rounded-3xl border border-slate-100 shadow-sm flex items-start gap-4">
                <div className="p-3 bg-brand-secondaryLight/50 text-brand-primary rounded-xl shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-heading text-sm font-extrabold text-brand-textDark">Email Queries</h3>
                  <p className="text-xs text-brand-textLight mt-1 leading-relaxed">
                    <a href="mailto:microgreens@farmhour.in" className="font-bold text-brand-primary hover:underline">
                      microgreens@farmhour.in
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Form container (Right) */}
          <div className="lg:col-span-7 bg-white p-8 md:p-12 rounded-[2.5rem] border border-slate-100 shadow-sm">
            {formState === "success" ? (
              <div className="text-center py-12 space-y-6">
                <div className="w-16 h-16 bg-brand-secondaryLight/50 rounded-full flex items-center justify-center text-brand-primary mx-auto border border-brand-secondary/20">
                  <MessageSquare className="w-8 h-8" />
                </div>
                <h3 className="font-heading text-xl font-extrabold text-brand-textDark">Message Sent Successfully</h3>
                <p className="text-xs text-brand-textLight max-w-sm mx-auto leading-relaxed">
                  Thank you for reaching out! Our crop manager will review your query and contact you within the next 2 hours.
                </p>
                <button
                  onClick={handleReset}
                  className="px-6 py-3 bg-brand-primary hover:bg-brand-primaryDark text-white text-xs font-extrabold rounded-full"
                >
                  Submit Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <h2 className="font-heading text-2xl font-extrabold text-brand-textDark">
                  Send a Message
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold text-brand-textDark mb-1.5">Full Name</label>
                    <input
                      type="text"
                      required
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus-ring text-xs bg-slate-50"
                      placeholder="John Doe"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-brand-textDark mb-1.5">Phone Number</label>
                    <input
                      type="tel"
                      required
                      pattern="[0-9]{10}"
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus-ring text-xs bg-slate-50"
                      placeholder="10-digit mobile number"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-brand-textDark mb-1.5">Email Address</label>
                  <input
                    type="email"
                    required
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus-ring text-xs bg-slate-50"
                    placeholder="john@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-brand-textDark mb-1.5">Subject</label>
                  <select
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus-ring text-xs bg-slate-50"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  >
                    <option value="General Inquiry">General Inquiry</option>
                    <option value="Subscription Help">Subscription Setup</option>
                    <option value="Corporate / Restaurant Order">Corporate / Restaurant Order</option>
                    <option value="Feedback / Quality Claim">Feedback / Quality Claim</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-brand-textDark mb-1.5">Message Content</label>
                  <textarea
                    required
                    rows={4}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus-ring text-xs bg-slate-50"
                    placeholder="Describe your inquiry details here..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  />
                </div>

                <button
                  type="submit"
                  disabled={formState === "submitting"}
                  className="w-full py-4 bg-brand-primary hover:bg-brand-primaryDark text-white text-xs font-extrabold rounded-2xl shadow-md transition-all flex items-center justify-center gap-2"
                >
                  {formState === "submitting" ? "Sending..." : "Send Message"}
                  <Send className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Map Mockup */}
        <div className="bg-white rounded-[2.5rem] p-5 border border-slate-100 shadow-sm relative overflow-hidden h-96 flex items-center justify-center text-center">
          <div className="absolute inset-0 bg-slate-50 opacity-40"></div>
          <div className="relative z-10 max-w-md space-y-4 px-6">
            <MapPin className="w-10 h-10 text-brand-primary mx-auto" />
            <h3 className="font-heading text-lg font-extrabold text-brand-textDark">
              Nellore & Kavali Delivery Coverage Area
            </h3>
            <p className="text-xs text-brand-textLight leading-relaxed">
              To guarantee that greens arrive within 4 hours of clipping, we restrict dispatch to a 15km radius surrounding our primary grow rooms in Mini Bypass Road (Nellore) and GNT Road (Kavali).
            </p>
            <div className="inline-flex gap-4 text-xs font-bold text-brand-primary bg-brand-secondaryLight/30 px-4 py-2 rounded-full">
              <span>✓ All of Nellore City</span>
              <span>✓ All of Kavali Town</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
