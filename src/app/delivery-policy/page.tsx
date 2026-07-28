import React from "react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Shipping & Delivery Policy | FarmHour Microgreens",
  description: "Learn about our local delivery practices in Nellore and Kavali. Fresh harvest guarantee with free shipping on subscriptions.",
  alternates: {
    canonical: "https://microgreens.farmhour.in/delivery-policy",
  },
};

export default function DeliveryPolicyPage() {
  return (
    <div className="py-12 md:py-20 bg-brand-bg min-h-screen text-brand-textDark">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 bg-white p-8 md:p-12 rounded-[2.5rem] border border-slate-100 shadow-sm space-y-6">
        <h1 className="font-heading text-3xl font-extrabold border-b border-slate-100 pb-4">
          Shipping & Delivery Policy
        </h1>
        <p className="text-xs text-brand-textLight">Last updated: June 16, 2026</p>

        <section className="space-y-3">
          <h2 className="font-heading text-lg font-bold">1. Delivery Boundaries</h2>
          <p className="text-xs sm:text-sm text-brand-textLight leading-relaxed">
            To guarantee that greens reach your kitchen within hours of harvest, we deliver strictly to addresses within the city limits of **Nellore** and the town limits of **Kavali** in Andhra Pradesh, India.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-heading text-lg font-bold">2. Subscription Delivery Days</h2>
          <p className="text-xs sm:text-sm text-brand-textLight leading-relaxed">
            Our FarmHour Essential subscription packages are dispatched twice every week:
            <br />
            - **Tuesday Morning Slot:** Dispatched between 8:00 AM and 11:00 AM.
            <br />
            - **Friday Morning Slot:** Dispatched between 8:00 AM and 11:00 AM.
            <br />
            Our crops are harvested beginning at 6:00 AM on these mornings.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-heading text-lg font-bold">3. Shipping Fees</h2>
          <p className="text-xs sm:text-sm text-brand-textLight leading-relaxed">
            - **Subscriptions:** Delivery is completely **FREE** for all subscription packages.
            <br />
            - **Single Pack Shop Orders:** Free delivery applies for orders totaling ₹300 or more. For smaller orders under ₹300, a minor local logistics fee of ₹30 is applied.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-heading text-lg font-bold">4. Handover Protocols</h2>
          <p className="text-xs sm:text-sm text-brand-textLight leading-relaxed">
            Since microgreens are highly perishable, we strongly recommend that someone is present to accept the delivery and immediately place it inside a refrigerator. If you are not at home, our delivery rider can leave the container with your apartment security gate, provided you notify our delivery line in advance.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-heading text-lg font-bold">5. Transit Issues</h2>
          <p className="text-xs sm:text-sm text-brand-textLight leading-relaxed">
            If your package is damaged during transit or arrives wilted, please take a quick picture and send it to our WhatsApp support within 2 hours of delivery. We will gladly coordinate a free replacement during our next harvest run.
          </p>
        </section>
      </div>
    </div>
  );
}
