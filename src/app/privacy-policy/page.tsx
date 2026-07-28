import React from "react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | FarmHour Microgreens",
  description: "Read our privacy guidelines. We protect client contact details and payment records for orders across Nellore & Kavali.",
  alternates: {
    canonical: "https://microgreens.farmhour.in/privacy-policy",
  },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="py-12 md:py-20 bg-brand-bg min-h-screen text-brand-textDark">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 bg-white p-8 md:p-12 rounded-[2.5rem] border border-slate-100 shadow-sm space-y-6">
        <h1 className="font-heading text-3xl font-extrabold border-b border-slate-100 pb-4">
          Privacy Policy
        </h1>
        <p className="text-xs text-brand-textLight">Last updated: June 16, 2026</p>

        <section className="space-y-3">
          <h2 className="font-heading text-lg font-bold">1. Information We Collect</h2>
          <p className="text-xs sm:text-sm text-brand-textLight leading-relaxed">
            When you purchase single packs or start a subscription on FarmHour, we collect your name, physical delivery address inside Nellore or Kavali, mobile number, and email. We require this data specifically to coordinate delivery schedules and ensure delivery within hours of harvest.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-heading text-lg font-bold">2. How We Use Information</h2>
          <p className="text-xs sm:text-sm text-brand-textLight leading-relaxed">
            We use your contact details to communicate harvest alerts, dispatch notifications, invoice details, and customer service updates. Payment transactions are processed via secure third-party gateway providers; we do not store raw credit card numbers or banking passwords on our local servers.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-heading text-lg font-bold">3. Data Sharing & Security</h2>
          <p className="text-xs sm:text-sm text-brand-textLight leading-relaxed">
            FarmHour does not rent or sell customer lists to third-party marketing brokers. Your delivery address and telephone details are shared strictly with our local delivery riders to facilitate package drop-offs.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-heading text-lg font-bold">4. Cookies</h2>
          <p className="text-xs sm:text-sm text-brand-textLight leading-relaxed">
            Our site uses essential browser cookies to persist your e-commerce cart selections and subscription choices while you navigate pages.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-heading text-lg font-bold">5. Contact Support</h2>
          <p className="text-xs sm:text-sm text-brand-textLight leading-relaxed">
            If you have questions about your personal records, please email our security officer at <a href="mailto:microgreens@farmhour.in" className="text-brand-primary font-bold hover:underline">microgreens@farmhour.in</a>.
          </p>
        </section>
      </div>
    </div>
  );
}
