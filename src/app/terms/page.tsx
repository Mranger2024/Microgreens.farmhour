import React from "react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service | FarmHour Microgreens",
  description: "Review terms of service. Guidelines for subscriptions, cancellations, and order deliveries in Nellore & Kavali.",
  alternates: {
    canonical: "https://microgreens.farmhour.in/terms",
  },
};

export default function TermsPage() {
  return (
    <div className="py-12 md:py-20 bg-brand-bg min-h-screen text-brand-textDark">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 bg-white p-8 md:p-12 rounded-[2.5rem] border border-slate-100 shadow-sm space-y-6">
        <h1 className="font-heading text-3xl font-extrabold border-b border-slate-100 pb-4">
          Terms of Service
        </h1>
        <p className="text-xs text-brand-textLight">Last updated: June 16, 2026</p>

        <section className="space-y-3">
          <h2 className="font-heading text-lg font-bold">1. Agreement to Terms</h2>
          <p className="text-xs sm:text-sm text-brand-textLight leading-relaxed">
            By accessing this website, placing single orders, or joining the FarmHour Essential subscription plan, you agree to be bound by these Terms of Service and comply with all applicable local regulations in Andhra Pradesh.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-heading text-lg font-bold">2. Subscription Rules</h2>
          <p className="text-xs sm:text-sm text-brand-textLight leading-relaxed">
            Subscribers receive 8 deliveries per month (6 + 2 EXTRA FREE deliveries, sent 2 per week: Tuesday and Friday). Invoices are raised monthly. Subscriptions can be paused or canceled by notifying our team via WhatsApp 48 hours prior to the next scheduled harvest cycle.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-heading text-lg font-bold">3. Harvest & Delivery Window</h2>
          <p className="text-xs sm:text-sm text-brand-textLight leading-relaxed">
            We deliver exclusively within Nellore and Kavali municipal bounds. Due to the fresh-cut nature of our crops, deliveries are dispatched within 4 hours of harvest. We do not ship to external districts or cities where transit times compromise product nutrition.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-heading text-lg font-bold">4. Product Warranties</h2>
          <p className="text-xs sm:text-sm text-brand-textLight leading-relaxed">
            Because microgreens are raw, perishable agricultural products, their lifetime is highly dependent on refrigeration. While we guarantee fresh delivery, we are not responsible for spoilage caused by keeping packs outside of refrigeration post-delivery.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-heading text-lg font-bold">5. Governing Law</h2>
          <p className="text-xs sm:text-sm text-brand-textLight leading-relaxed">
            These terms are governed by and construed in accordance with the laws of the State of Andhra Pradesh, India. Any disputes shall be subject to the exclusive jurisdiction of the local courts of Nellore.
          </p>
        </section>
      </div>
    </div>
  );
}
