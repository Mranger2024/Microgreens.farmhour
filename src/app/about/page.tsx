import React from "react";
import type { Metadata } from "next";
import { Sparkles, Target, Compass, Award } from "lucide-react";

export const metadata: Metadata = {
  title: "About Us | Our Story & Mission | FarmHour Microgreens",
  description: "Read the story behind FarmHour. Why we started our soil-free vertical indoor farm in Nellore & Kavali to battle pesticide-heavy agricultural supply chains.",
  keywords: "about farmhour, organic farming Nellore, pesticide free vegetables Kavali",
  alternates: {
    canonical: "https://microgreens.farmhour.in/about",
  },
};

export default function AboutPage() {
  return (
    <div className="py-12 md:py-20 bg-brand-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="max-w-3xl mx-auto text-center mb-16 space-y-4">
          <span className="text-xs font-bold text-brand-primary uppercase tracking-widest bg-brand-primary/10 px-3 py-1 rounded-full">
            Our Identity
          </span>
          <h1 className="font-heading text-4xl sm:text-5xl font-extrabold text-brand-textDark">
            About FarmHour Microgreens
          </h1>
          <p className="text-sm text-brand-textLight">
            We are a premium, D2C health-tech food brand bridging the gap between harvest time and nutrition delivery.
          </p>
        </div>

        {/* Founding Story */}
        <div className="bg-white rounded-[2.5rem] p-8 md:p-16 border border-slate-100 shadow-sm mb-20 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-brand-textDark">
              Why FarmHour Started
            </h2>
            <div className="space-y-4 text-xs sm:text-sm text-brand-textLight leading-relaxed">
              <p>
                Modern urban food supply chains are fundamentally broken. The vegetables arriving at households in Nellore and Kavali are often grown using high doses of chemical fertilizers and synthetic pesticides to withstand pests and weather.
              </p>
              <p>
                Furthermore, by the time these greens are harvested, shipped, cold-stored, and sold in local markets, they have been detached from their roots for 5 to 7 days. Studies show that leafy greens lose up to 50% of their vitamins and active enzymes during this transit gap.
              </p>
              <p>
                <strong>FarmHour was created to change this.</strong> We established clean, indoor, soil-free vertical farming facilities right inside our local towns. By cultivating greens in controlled hydroponic shelves, we eliminate the need for pesticides. And by delivering direct to consumers, we reduce the harvest-to-home timeline to just a few hours.
              </p>
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="rounded-3xl overflow-hidden border-4 border-white shadow-xl aspect-video lg:aspect-square">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://images.unsplash.com/photo-1633133451255-5e7b18ba768a?q=80&w=600&auto=format&fit=crop"
                alt="Modern indoor agriculture"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Mission & Vision cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          {/* Mission */}
          <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm hover-card flex flex-col justify-between">
            <div className="p-4 bg-brand-secondaryLight/50 text-brand-primary rounded-2xl w-max mb-6">
              <Target className="w-6 h-6" />
            </div>
            <div className="space-y-3">
              <h3 className="font-heading text-xl font-extrabold text-brand-textDark">Our Mission</h3>
              <p className="text-xs sm:text-sm text-brand-textLight leading-relaxed">
                To provide fresh, bio-active, pesticide-free nutrition to every household in Nellore and Kavali. We aim to make adding nutrient-dense superfoods to daily diets simple, affordable, and incredibly convenient through our structured delivery cycles.
              </p>
            </div>
          </div>

          {/* Vision */}
          <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm hover-card flex flex-col justify-between">
            <div className="p-4 bg-brand-secondaryLight/50 text-brand-primary rounded-2xl w-max mb-6">
              <Compass className="w-6 h-6" />
            </div>
            <div className="space-y-3">
              <h3 className="font-heading text-xl font-extrabold text-brand-textDark">Our Vision</h3>
              <p className="text-xs sm:text-sm text-brand-textLight leading-relaxed">
                To become Andhra Pradesh's most trusted and reliable fresh nutrition brand. We envision building decentralized smart indoor farms in multiple towns, empowering families to take control of their health through local, zero-chemical functional foods.
              </p>
            </div>
          </div>
        </div>

        {/* Core Values */}
        <div className="bg-brand-primary text-white rounded-[2.5rem] p-8 md:p-12 shadow-xl">
          <div className="text-center max-w-2xl mx-auto mb-10 space-y-4">
            <h3 className="font-heading text-2xl font-extrabold">Our Core Operating Values</h3>
            <p className="text-xs text-slate-100">The parameters that guide our indoor growers every single day.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="space-y-2.5">
              <div className="text-brand-accent font-heading font-extrabold text-lg">1. 100% Transparency</div>
              <p className="text-xs text-slate-200 px-4">
                No hidden chemicals, no secret spray residues. Customers are always welcome to schedule a walk-through at our local Nellore farm facility.
              </p>
            </div>
            <div className="space-y-2.5 border-y md:border-y-0 md:border-x border-white/10 py-6 md:py-0">
              <div className="text-brand-accent font-heading font-extrabold text-lg">2. Harvest to Hours</div>
              <p className="text-xs text-slate-200 px-4">
                We respect the cellular vitality of plants. We refuse to hold harvested stock in refrigeration overnight. If it's not delivered in hours, we don't ship it.
              </p>
            </div>
            <div className="space-y-2.5">
              <div className="text-brand-accent font-heading font-extrabold text-lg">3. Hygiene First</div>
              <p className="text-xs text-slate-200 px-4">
                Soil contains biological spores. By using soil-free organic mediums and sanitized water loops, we guarantee our microgreens are clean and ready to eat.
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
