import React from "react";
import type { Metadata } from "next";
import { TrustBadge } from "@/components/TrustBadge";
import { BookOpen, Sprout, TrendingUp, Compass, Check } from "lucide-react";

export const metadata: Metadata = {
  title: "What are Microgreens? Nutritional Benefits & Research | FarmHour",
  description: "Learn what microgreens are, how they differ from sprouts and mature veggies, and their scientific health benefits. Freshly grown and delivered in Nellore & Kavali.",
  keywords: "microgreens vs sprouts, broccoli microgreens benefits, nutritional benefits of microgreens, superfoods Nellore",
  alternates: {
    canonical: "https://microgreens.farmhour.in/what-are-microgreens",
  },
};

export default function WhatAreMicrogreensPage() {
  const tableData = [
    {
      factor: "Growth Stage",
      sprouts: "Germinated seeds (2-5 days)",
      microgreens: "First true leaves (7-14 days)",
      vegetables: "Fully matured crop (40-90 days)",
    },
    {
      factor: "Growing Medium",
      sprouts: "Water only (humid/dark jar)",
      microgreens: "Hydroponics / Soil / Coco-coir with light",
      vegetables: "Soil, fields, open agriculture",
    },
    {
      factor: "Nutrient Density",
      sprouts: "Moderate (enzymes high)",
      microgreens: "Extremely High (up to 40x vitamins)",
      vegetables: "Standard baseline nutrients",
    },
    {
      factor: "Bacterial Risk",
      sprouts: "High (due to wet, warm humidity)",
      microgreens: "Very Low (ventilated vertical farms)",
      vegetables: "Low-Moderate (subject to field soil)",
    },
    {
      factor: "Parts Eaten",
      sprouts: "Seed, root, and tiny shoot",
      microgreens: "Stem and cotyledon leaves only",
      vegetables: "Root, stem, leaves, or fruit",
    },
  ];

  return (
    <div className="py-12 md:py-20 bg-brand-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="max-w-3xl mx-auto text-center mb-16 space-y-4">
          <span className="text-xs font-bold text-brand-secondary uppercase tracking-widest bg-brand-secondaryLight/30 px-3 py-1 rounded-full">
            Educational Guide
          </span>
          <h1 className="font-heading text-4xl sm:text-5xl font-extrabold text-brand-textDark">
            What Are Microgreens?
          </h1>
          <p className="text-sm text-brand-textLight">
            An in-depth scientific breakdown of nature's most concentrated source of vitamins, minerals, and plant-based antioxidants.
          </p>
        </div>

        {/* Section 1: Biological Definition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20">
          <div className="lg:col-span-7 space-y-6">
            <h2 className="font-heading text-2xl font-extrabold text-brand-textDark">
              The Basics: Tiny But Powerful
            </h2>
            <p className="text-xs sm:text-sm text-brand-textLight leading-relaxed">
              Microgreens are young vegetable greens that are approximately 1 to 3 inches tall. They fall directly between a sprout and a baby green. 
              After planting, seeds develop a root system and push up embryonic leaves called **cotyledons**. 
              Just as the first set of "true leaves" begins to emerge, the plant is harvested by clipping the stem right above the soil line.
            </p>
            <p className="text-xs sm:text-sm text-brand-textLight leading-relaxed">
              Because they are harvested in this initial growth surge, they contain the absolute peak volume of cellular energy and nutrition designed to grow a massive, mature plant. All of that nutrition is condensed into a tiny, flavor-packed seedling!
            </p>
            <div className="p-5 bg-white rounded-3xl border border-slate-100 flex gap-3 text-xs text-brand-textDark font-semibold">
              <Compass className="w-5 h-5 text-brand-primary shrink-0 mt-0.5" />
              <div>
                <p className="text-brand-primary">Grown Purely in Nellore & Kavali</p>
                <p className="text-[11px] text-brand-textLight mt-0.5 font-normal">
                  Our indoor tech hubs optimize temperature, humidity, and light spectrums so every seed reaches its peak nutritional potential without single pesticide applications.
                </p>
              </div>
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="rounded-3xl overflow-hidden border-4 border-white shadow-xl aspect-video md:aspect-square">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://images.unsplash.com/photo-1459162314928-9fe3e6c6fc43?q=80&w=600&auto=format&fit=crop"
                alt="Broccoli microgreen stems"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Section 2: Nutritional Benefits */}
        <div className="bg-white rounded-[2.5rem] p-8 md:p-16 border border-slate-100 shadow-sm mb-20">
          <div className="max-w-3xl mx-auto text-center mb-12 space-y-4">
            <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-brand-textDark">
              The 40x Nutrient Density Fact
            </h2>
            <p className="text-xs sm:text-sm text-brand-textLight">
              In 2012, researchers at the University of Maryland and the USDA conducted a comprehensive study analyzing the nutrient profiles of 25 microgreen varieties.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center space-y-3 p-6 bg-brand-bg rounded-2xl border border-slate-50">
              <div className="text-3xl font-extrabold text-brand-primary">40x</div>
              <h4 className="font-heading text-sm font-bold text-brand-textDark">Vitamins C & E</h4>
              <p className="text-[11px] text-brand-textLight">
                Red cabbage and cilantro microgreens were shown to have 40 times higher concentrations of antioxidants compared to their mature counterparts.
              </p>
            </div>
            <div className="text-center space-y-3 p-6 bg-brand-bg rounded-2xl border border-slate-50">
              <div className="text-3xl font-extrabold text-brand-primary">10x</div>
              <h4 className="font-heading text-sm font-bold text-brand-textDark">Beta-Carotene</h4>
              <p className="text-[11px] text-brand-textLight">
                Essential for eye health and immune cell defense. Microgreen leaves show vastly superior bio-availability than mature storage crops.
              </p>
            </div>
            <div className="text-center space-y-3 p-6 bg-brand-bg rounded-2xl border border-slate-50">
              <div className="text-3xl font-extrabold text-brand-primary">100%</div>
              <h4 className="font-heading text-sm font-bold text-brand-textDark">Bio-Active Enzymes</h4>
              <p className="text-[11px] text-brand-textLight">
                Uncooked, live greens support gut microbiota, aiding metabolic breakdown and digestive health.
              </p>
            </div>
          </div>
        </div>

        {/* Section 3: Sprouts vs Microgreens vs Vegetables */}
        <div className="mb-20">
          <div className="text-center max-w-2xl mx-auto mb-10 space-y-4">
            <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-brand-textDark">
              The Differences Explained
            </h2>
            <p className="text-xs sm:text-sm text-brand-textLight">
              Many people mistake microgreens for sprouts or baby greens. Let's look at the scientific classification.
            </p>
          </div>

          <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm border-collapse">
                <thead>
                  <tr className="bg-brand-bg border-b border-slate-100 font-heading font-extrabold text-brand-textDark">
                    <th className="p-4 sm:p-5">Growth Factor</th>
                    <th className="p-4 sm:p-5">Sprouts</th>
                    <th className="p-4 sm:p-5 text-brand-primary">Microgreens</th>
                    <th className="p-4 sm:p-5">Mature Vegetables</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
                  {tableData.map((row, idx) => (
                    <tr key={idx}>
                      <td className="p-4 sm:p-5 font-bold text-brand-textDark bg-brand-bg/10">{row.factor}</td>
                      <td className="p-4 sm:p-5">{row.sprouts}</td>
                      <td className="p-4 sm:p-5 text-brand-primary font-semibold">{row.microgreens}</td>
                      <td className="p-4 sm:p-5">{row.vegetables}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Section 4: Scientific Research Details */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20 items-center">
          <div className="space-y-6">
            <h2 className="font-heading text-2xl font-extrabold text-brand-textDark">
              Medical & Scientific Research
            </h2>
            <p className="text-xs sm:text-sm text-brand-textLight leading-relaxed">
              Clinical studies increasingly validate the therapeutic role of microgreens in modern diets. For example, Broccoli microgreens are rich in **Glucoraphanin**, which enzymatically converts to **Sulforaphane** when cut or chewed.
            </p>
            <p className="text-xs sm:text-sm text-brand-textLight leading-relaxed">
              Sulforaphane is a potent activator of the Nrf2 pathway, which triggers cell defense mechanisms that neutralize free radicals, reduce glucose outputs in diabetes, and aid liver detoxification channels.
            </p>

            <div className="space-y-3">
              <div className="flex gap-2 text-xs font-bold text-brand-textDark">
                <Check className="w-4 h-4 text-brand-secondary shrink-0 mt-0.5" />
                <span>Supports blood sugar control (due to insulin sensitizing compounds)</span>
              </div>
              <div className="flex gap-2 text-xs font-bold text-brand-textDark">
                <Check className="w-4 h-4 text-brand-secondary shrink-0 mt-0.5" />
                <span>Cardio-protective factors (helping reduce LDL cholesterol markers)</span>
              </div>
              <div className="flex gap-2 text-xs font-bold text-brand-textDark">
                <Check className="w-4 h-4 text-brand-secondary shrink-0 mt-0.5" />
                <span>Anti-inflammatory pathway regulators</span>
              </div>
            </div>
          </div>

          <div className="bg-brand-primary text-white p-8 md:p-12 rounded-[2.5rem] shadow-xl space-y-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-40 h-40 bg-white/5 rounded-full blur-2xl"></div>
            <BookOpen className="w-10 h-10 text-brand-accent" />
            <h3 className="font-heading text-lg sm:text-xl font-bold">Key Peer-Reviewed Reference</h3>
            <blockquote className="text-xs text-slate-100 italic leading-relaxed">
              "Broccoli sprouts/microgreens contain 10-100 times higher levels of glucoraphanin (the precursor to sulforaphane) than mature broccoli heads. Daily intake has demonstrated substantial reduction of oxidative stress markers in type 2 diabetic subjects."
            </blockquote>
            <p className="text-[10px] text-brand-secondary font-bold uppercase tracking-wider">
              — Journal of Agricultural and Food Chemistry
            </p>
          </div>
        </div>

        {/* Section 5: Profiles of Best Microgreens */}
        <div>
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-brand-textDark">
              The Best Microgreens to Consume
            </h2>
            <p className="text-xs sm:text-sm text-brand-textLight">
              Our farm grows the 4 most nutrient-dense varieties available, each with distinct health outcomes.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Broccoli */}
            <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm space-y-4">
              <h4 className="font-heading text-base font-extrabold text-brand-primary">1. Broccoli</h4>
              <p className="text-xs text-brand-textLight leading-relaxed">
                The ultimate health defense. High sulforaphane concentration supports heart, vascular health, and inflammation control.
              </p>
              <div className="text-[10px] font-bold text-brand-secondary uppercase">Focus: Inflammation & Detox</div>
            </div>

            {/* Radish */}
            <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm space-y-4">
              <h4 className="font-heading text-base font-extrabold text-brand-primary">2. Radish</h4>
              <p className="text-xs text-brand-textLight leading-relaxed">
                High in Vitamin C, potassium, and digestive enzymes. A spicy, peppery profile that supports gut metabolism.
              </p>
              <div className="text-[10px] font-bold text-brand-secondary uppercase">Focus: Digestion & Liver</div>
            </div>

            {/* Pea Shoots */}
            <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm space-y-4">
              <h4 className="font-heading text-base font-extrabold text-brand-primary">3. Pea Shoots</h4>
              <p className="text-xs text-brand-textLight leading-relaxed">
                Sweet and crunchy. Full of plant proteins, amino acids, and high-fiber levels. Promotes vascular health and satiety.
              </p>
              <div className="text-[10px] font-bold text-brand-secondary uppercase">Focus: Weight Loss & Protein</div>
            </div>

            {/* Sunflower */}
            <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm space-y-4">
              <h4 className="font-heading text-base font-extrabold text-brand-primary">4. Sunflower</h4>
              <p className="text-xs text-brand-textLight leading-relaxed">
                Crisp and nutty. Packed with complete proteins, zinc, Vitamin B complex, and Vitamin D to support bone strength and immunity.
              </p>
              <div className="text-[10px] font-bold text-brand-secondary uppercase">Focus: Immunity & Bones</div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
