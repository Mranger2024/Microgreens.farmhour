"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import {
  CheckCircle,
  ShieldCheck,
  Award,
  Sprout,
  ShoppingBag,
  ArrowRight,
  Sparkles,
  Zap,
  Heart,
  Activity,
  Gift,
  Clock,
  Truck,
  RotateCcw,
  Star,
  ChevronDown,
  Info,
  Calendar,
  Lock,
  Leaf,
  Check,
} from "lucide-react";

export default function SubscriptionsPage() {
  const { setSubscription } = useCart();

  // Plan Selection State: "essential" | "family"
  const [selectedPlan, setSelectedPlan] = useState<"essential" | "family">("essential");
  
  // Interactive Gallery State
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  // 30-Day Timeline Tab State
  const [activeTimelineWeek, setActiveTimelineWeek] = useState(0);

  // FAQ Accordion State
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const galleryImages = [
    {
      src: "https://images.unsplash.com/photo-1540420773420-3366772f4999?q=80&w=1000&auto=format&fit=crop",
      title: "The Living Harvest Clamshell",
      caption: "Harvested fresh within 2-4 hours of delivery. Packed living with roots intact.",
    },
    {
      src: "https://images.unsplash.com/photo-1459162314928-9fe3e6c6fc43?q=80&w=1000&auto=format&fit=crop",
      title: "Broccoli Microgreens (Sulforaphane)",
      caption: "Up to 50x higher sulforaphane concentration than mature market broccoli.",
    },
    {
      src: "https://images.unsplash.com/photo-1593850685398-e79bab596d1d?q=80&w=1000&auto=format&fit=crop",
      title: "Sunflower & Pea Shoots",
      caption: "Rich in complete plant protein, zinc, selenium, and active digestive enzymes.",
    },
    {
      src: "https://images.unsplash.com/photo-1633133451255-5e7b18ba768a?q=80&w=1000&auto=format&fit=crop",
      title: "Daily Culinary Integration",
      caption: "Sprinkle onto eggs, dosas, parathas, rice bowls, or salads for effortless nutrition.",
    },
  ];

  const plans = {
    essential: {
      id: "farmhour-essential",
      name: "FarmHour Essential",
      tag: "MOST POPULAR",
      subtitle: "For 1-2 health-focused individuals",
      price: 999,
      deliveries: 6,
      perDelivery: "₹166.50",
      totalGrams: "600g",
      frequency: "Scheduled weekly deliveries",
      description: "6 fresh harvests delivered straight from our vertical farm per month. Keep a constant, living supply of vital micronutrients in your fridge.",
      features: [
        "6 Fresh Deliveries per Month",
        "100g Harvest Weight per Delivery (600g Total)",
        "Rotating Varieties: Broccoli, Radish, Sunflower, Pea Shoots",
        "Free Doorstep Delivery in Nellore & Kavali",
        "Free Subscriber Welcome Kit (Glass Crisper + Shears)",
        "Pause or Skip Anytime via WhatsApp (48h notice)",
      ],
    },
    family: {
      id: "farmhour-family",
      name: "Family Longevity Pack",
      tag: "BEST VALUE FOR FAMILIES",
      subtitle: "For households of 3-5 members",
      price: 1899,
      deliveries: 12,
      perDelivery: "₹158.25",
      totalGrams: "1,200g (1.2 kg)",
      frequency: "Scheduled weekly deliveries (2 packs per drop)",
      description: "Double the living superfoods per delivery. Perfect for nourishing kids with hidden greens and supporting aging parents with cellular blood sugar balance.",
      features: [
        "12 Packs per Month (6 Deliveries x 2 Packs)",
        "200g Harvest Weight per Delivery (1.2 kg Total)",
        "Simultaneous Multi-Variety Mixes every delivery",
        "Free Priority Doorstep Delivery in Nellore & Kavali",
        "Free Deluxe Welcome Kit (Glass Crisper + Snippers + Guide)",
        "Dedicated VIP Concierge Support & 1-Click Pause",
      ],
    },
  };

  const currentPlan = plans[selectedPlan];

  const handleSubscribe = () => {
    setSubscription({
      id: currentPlan.id,
      name: currentPlan.name,
      price: currentPlan.price,
      deliveries: currentPlan.deliveries,
      frequency: currentPlan.frequency,
    });
  };

  const timelineWeeks = [
    {
      week: "Week 1",
      title: "Digestive Fire & Metabolic Cleanse",
      subtitle: "Immediate enzyme activation",
      description:
        "Unlike dead supermarket greens or synthetic pills, raw living microgreens contain active plant digestive enzymes. Within the first 7 days, you'll notice reduced post-lunch sluggishness, smoother gut transit, and zero heavy bloating after meals.",
      highlights: ["Active live enzymes kick in", "Reduced afternoon fatigue & brain fog", "Noticeable digestive lightness"],
    },
    {
      week: "Week 2",
      title: "Cellular Energy & Skin Oxygenation",
      subtitle: "Trace minerals absorb at cellular depth",
      description:
        "Bio-available Vitamin C, E, and concentrated chlorophyll enter the bloodstream to combat oxidative damage from sun and pollution. You'll wake up feeling more refreshed with clearer skin texture and sustained natural vitality without needing excess caffeine.",
      highlights: ["Clearer skin hydration & radiance", "Higher stamina through natural zinc & folate", "Eliminates 3 PM energy crashes"],
    },
    {
      week: "Week 3",
      title: "Glycemic Stability & Craving Control",
      subtitle: "Natural glucosinolates at work",
      description:
        "Sulforaphane from Broccoli and polyphenols from Radish microgreens actively blunt rapid glucose spikes after carbohydrate-heavy meals (rice, roti, dosa). Constant sugar and junk cravings begin to fade naturally.",
      highlights: ["Fewer mid-meal sugar cravings", "Blunted blood sugar spikes post meals", "Optimized metabolic rhythm"],
    },
    {
      week: "Week 4+",
      title: "Foundational Cellular Longevity",
      subtitle: "Rebuilt biological reserves",
      description:
        "Your body shifts from surviving on depleted food to thriving on continuous, living micronutrients. Cellular Nrf2 pathways are continuously active, supporting liver detoxification, cardiovascular elasticity, and immune defense 365 days a year.",
      highlights: ["Comprehensive cellular antioxidant shield", "Stronger baseline seasonal immunity", "Long-term cardiovascular & metabolic defense"],
    },
  ];

  const faqs = [
    {
      q: "Why 6 deliveries a month instead of once a month?",
      a: "Living microgreens are delicate, living crops. Within 4-6 days of harvest, standard vegetables lose up to 50% of their vitamins and enzymes. By delivering 6 times a month (roughly every 5 days), your kitchen always has crisp, living greens with peak biological potency.",
    },
    {
      q: "Can I pause or skip a delivery if I am traveling?",
      a: "Yes, completely hassle-free! Just send a message to our subscriber WhatsApp concierge at least 48 hours before your scheduled harvest day. We will pause your trays and extend your subscription cycle so you never lose a single delivery.",
    },
    {
      q: "What is included in the Free Welcome Kit?",
      a: "With your first subscription box, you receive our Subscriber Welcome Kit (valued at ₹698): an airtight food-grade glass crisper box designed to keep microgreens crisp for 10+ days, stainless steel precision harvesting shears, and our Microgreens Longevity & Daily Recipe Handbook.",
    },
    {
      q: "How do I incorporate microgreens into daily Indian meals?",
      a: "It requires zero cooking! In fact, eating them raw preserves 100% of the enzymes. Simply snip a handful and sprinkle it over your breakfast eggs, dosas, poha, dal-rice, curd rice, sandwiches, or evening salads. It adds a delicious crunchy, fresh pop to any meal.",
    },
    {
      q: "Are these safe for children and diabetic parents?",
      a: "Absolutely. Our crops are grown using 100% Reverse Osmosis (RO) purified drinking water and certified non-GMO organic seeds in a sterile indoor environment without a single drop of chemical pesticide, fungicide, or soil bacteria. They are ideal for children's immunity and seniors managing glucose levels.",
    },
    {
      q: "How does payment work?",
      a: "You pay securely online for your monthly subscription via UPI (GPay, PhonePe, Paytm), credit/debit card, or net banking. You are never locked into an unbreakable contract—you can pause or cancel anytime.",
    },
  ];

  return (
    <div className="bg-brand-bg text-brand-textDark min-h-screen">
      
      {/* 1. TOP ANNOUNCEMENT & TRUST BAR */}
      <div className="bg-brand-primaryDark text-white py-2.5 px-4 text-center text-xs font-semibold tracking-wide border-b border-brand-primary/30">
        <div className="max-w-7xl mx-auto flex items-center justify-center gap-2 flex-wrap">
          <span className="flex items-center gap-1 text-brand-accent">
            <Star className="w-3.5 h-3.5 fill-current" />
            <Star className="w-3.5 h-3.5 fill-current" />
            <Star className="w-3.5 h-3.5 fill-current" />
            <Star className="w-3.5 h-3.5 fill-current" />
            <Star className="w-3.5 h-3.5 fill-current" />
          </span>
          <span className="font-bold">4.9/5 RATED BY 420+ FAMILIES IN NELLORE & KAVALI</span>
          <span className="hidden sm:inline text-white/40">•</span>
          <span className="hidden sm:inline text-slate-200">Harvested & Delivered Within 2-4 Hours • Zero Soil • Zero Pesticides</span>
        </div>
      </div>

      {/* 2. MAIN HERO OFFER CONFIGURATOR (IM8-STYLE) */}
      <section className="py-10 md:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">

          {/* LEFT COLUMN: INTERACTIVE GALLERY & CLINICAL BADGES */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Main Featured Image Container */}
            <div className="relative rounded-[2rem] overflow-hidden bg-white border border-slate-200/80 shadow-lg aspect-[4/3] group">
              <img
                src={galleryImages[activeImageIndex].src}
                alt={galleryImages[activeImageIndex].title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent pointer-events-none" />
              
              {/* Badges on Image */}
              <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-extrabold uppercase tracking-wider bg-brand-primary text-white shadow-md backdrop-blur-md">
                  <Sprout className="w-3.5 h-3.5" /> Living Superfood Foundation
                </span>
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-white/95 text-brand-primaryDark shadow-sm">
                  <Clock className="w-3 h-3 text-brand-primary" /> Cut Morning of Delivery
                </span>
              </div>

              {/* Caption on Image */}
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <h4 className="font-heading font-extrabold text-lg sm:text-xl drop-shadow-md">
                  {galleryImages[activeImageIndex].title}
                </h4>
                <p className="text-xs sm:text-sm text-slate-200 drop-shadow line-clamp-1 mt-0.5">
                  {galleryImages[activeImageIndex].caption}
                </p>
              </div>
            </div>

            {/* Thumbnail Navigation */}
            <div className="grid grid-cols-4 gap-3">
              {galleryImages.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImageIndex(idx)}
                  className={`relative rounded-xl overflow-hidden aspect-video border-2 transition-all duration-200 text-left ${
                    activeImageIndex === idx
                      ? "border-brand-primary ring-2 ring-brand-primary/20 scale-[1.02]"
                      : "border-slate-200 opacity-70 hover:opacity-100"
                  }`}
                >
                  <img src={img.src} alt={img.title} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>

            {/* Welcome Gift Showcase Card (IM8-Style Free Gift Callout) */}
            <div className="bg-gradient-to-br from-brand-secondaryLight/60 to-emerald-50 rounded-2xl p-5 border border-brand-secondary/30 flex flex-col sm:flex-row items-center gap-5 shadow-sm">
              <div className="w-14 h-14 rounded-2xl bg-brand-primary text-white flex items-center justify-center shrink-0 shadow-md">
                <Gift className="w-7 h-7 text-brand-accent animate-pulse-subtle" />
              </div>
              <div className="space-y-1 text-center sm:text-left flex-1">
                <div className="flex items-center justify-center sm:justify-start gap-2">
                  <span className="text-[10px] font-extrabold uppercase bg-brand-accent text-brand-textDark px-2 py-0.5 rounded-md">
                    FREE SUBSCRIBER GIFT
                  </span>
                  <span className="text-xs font-bold text-brand-primary line-through text-slate-400">Value ₹698</span>
                  <span className="text-xs font-extrabold text-brand-primary">100% FREE</span>
                </div>
                <h4 className="font-heading font-extrabold text-brand-textDark text-sm sm:text-base">
                  Delivered with your 1st Month Subscription Box
                </h4>
                <p className="text-xs text-brand-textLight">
                  Includes: <strong>Food-Grade Airtight Glass Crisper</strong> (keeps greens crisp for 10+ days), <strong>Stainless Steel Herb Snippers</strong> &amp; <strong>Microgreens Longevity Recipe Guide</strong>.
                </p>
              </div>
            </div>

            {/* Clinical Highlights Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
              <div className="bg-white p-3.5 rounded-xl border border-slate-200/80 text-center space-y-1">
                <span className="text-xl font-extrabold text-brand-primary">40x</span>
                <p className="text-[11px] font-semibold text-brand-textLight leading-tight">Concentrated Nutrients vs Mature Veggies</p>
              </div>
              <div className="bg-white p-3.5 rounded-xl border border-slate-200/80 text-center space-y-1">
                <span className="text-xl font-extrabold text-brand-primary">50x</span>
                <p className="text-[11px] font-semibold text-brand-textLight leading-tight">Sulforaphane in Broccoli Microgreens</p>
              </div>
              <div className="bg-white p-3.5 rounded-xl border border-slate-200/80 text-center space-y-1">
                <span className="text-xl font-extrabold text-brand-primary">0%</span>
                <p className="text-[11px] font-semibold text-brand-textLight leading-tight">Chemical Pesticides, Fungicides, or Soil</p>
              </div>
              <div className="bg-white p-3.5 rounded-xl border border-slate-200/80 text-center space-y-1">
                <span className="text-xl font-extrabold text-brand-primary">2-4h</span>
                <p className="text-[11px] font-semibold text-brand-textLight leading-tight">Harvest to Your Front Door Window</p>
              </div>
            </div>

          </div>

          {/* RIGHT COLUMN: THE SUBSCRIPTION PURCHASE CONFIGURATOR */}
          <div className="lg:col-span-5">
            <div className="bg-white rounded-[2rem] p-6 sm:p-8 border border-slate-200 shadow-xl relative">

              {/* Header Info */}
              <div className="space-y-2 border-b border-slate-100 pb-5">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-extrabold uppercase tracking-widest text-brand-primary bg-brand-primary/10 px-3 py-1 rounded-full">
                    FOUNDATIONAL DAILY NUTRITION
                  </span>
                  <div className="flex items-center gap-1 text-xs font-bold text-slate-700">
                    <Star className="w-3.5 h-3.5 fill-brand-accent text-brand-accent" />
                    <span>4.9</span>
                    <span className="text-slate-400">(420+)</span>
                  </div>
                </div>

                <h1 className="font-heading text-2xl sm:text-3xl font-extrabold text-brand-textDark">
                  The Daily Longevity Subscription
                </h1>
                <p className="text-xs sm:text-sm text-brand-textLight leading-relaxed">
                  Your household's continuous supply of fresh, living superfoods to combat hidden hunger, balance blood sugar, and support cellular health.
                </p>
              </div>

              {/* TIER SELECTOR CARDS (Essential vs Family) */}
              <div className="pt-5 space-y-3.5">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Step 1: Choose Your Plan Size
                </span>

                {/* Plan 1: Essential (6 Deliveries) */}
                <div
                  onClick={() => setSelectedPlan("essential")}
                  className={`p-4 rounded-2xl border-2 cursor-pointer transition-all duration-200 relative ${
                    selectedPlan === "essential"
                      ? "border-brand-primary bg-brand-secondaryLight/20 shadow-md ring-1 ring-brand-primary/20"
                      : "border-slate-200 hover:border-slate-300 bg-white"
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${
                          selectedPlan === "essential"
                            ? "border-brand-primary bg-brand-primary text-white"
                            : "border-slate-300"
                        }`}
                      >
                        {selectedPlan === "essential" && <Check className="w-3 h-3 stroke-[3]" />}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="font-heading font-extrabold text-brand-textDark text-base">
                            FarmHour Essential
                          </h4>
                          <span className="text-[9px] font-extrabold uppercase px-2 py-0.5 rounded-full bg-brand-primary text-white">
                            MOST POPULAR
                          </span>
                        </div>
                        <p className="text-xs text-brand-textLight">
                          6 Deliveries / mo • 600g Total • Ideal for 1-2 people
                        </p>
                      </div>
                    </div>

                    <div className="text-right">
                      <div className="font-heading text-xl font-extrabold text-brand-primary">₹999</div>
                      <div className="text-[10px] text-slate-500 font-semibold">₹166.50 / delivery</div>
                    </div>
                  </div>
                </div>

                {/* Plan 2: Family Longevity (12 Deliveries / Packs) */}
                <div
                  onClick={() => setSelectedPlan("family")}
                  className={`p-4 rounded-2xl border-2 cursor-pointer transition-all duration-200 relative ${
                    selectedPlan === "family"
                      ? "border-brand-primary bg-brand-secondaryLight/20 shadow-md ring-1 ring-brand-primary/20"
                      : "border-slate-200 hover:border-slate-300 bg-white"
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${
                          selectedPlan === "family"
                            ? "border-brand-primary bg-brand-primary text-white"
                            : "border-slate-300"
                        }`}
                      >
                        {selectedPlan === "family" && <Check className="w-3 h-3 stroke-[3]" />}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="font-heading font-extrabold text-brand-textDark text-base">
                            Family Longevity Pack
                          </h4>
                          <span className="text-[9px] font-extrabold uppercase px-2 py-0.5 rounded-full bg-brand-accent text-brand-textDark">
                            BEST FOR 3-5 MEMBERS
                          </span>
                        </div>
                        <p className="text-xs text-brand-textLight">
                          12 Packs (6 drops x 2 packs) • 1.2 kg Total • Save 15%
                        </p>
                      </div>
                    </div>

                    <div className="text-right">
                      <div className="font-heading text-xl font-extrabold text-brand-primary">₹1,899</div>
                      <div className="text-[10px] text-slate-500 font-semibold">₹158.25 / pack</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* What's In Your Delivery Box */}
              <div className="mt-6 pt-5 border-t border-slate-100 space-y-3">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Step 2: Review Your Included Benefits
                </span>

                <ul className="space-y-2.5 text-xs text-slate-700">
                  {currentPlan.features.map((feat, idx) => (
                    <li key={idx} className="flex items-center gap-2.5">
                      <CheckCircle className="w-4 h-4 text-brand-primary shrink-0" />
                      <span className="font-medium">{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Rotating Varieties Included */}
              <div className="mt-5 p-3.5 bg-slate-50 rounded-xl border border-slate-100 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-brand-textDark flex items-center gap-1.5">
                    <Sprout className="w-3.5 h-3.5 text-brand-primary" /> Active Crop Rotation
                  </span>
                  <span className="text-[10px] text-brand-primary font-bold">Rotates Every Delivery</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  <span className="text-[10px] font-bold bg-white px-2 py-0.5 rounded border border-slate-200 text-slate-700">Broccoli (Sulforaphane)</span>
                  <span className="text-[10px] font-bold bg-white px-2 py-0.5 rounded border border-slate-200 text-slate-700">Radish (Blood Sugar)</span>
                  <span className="text-[10px] font-bold bg-white px-2 py-0.5 rounded border border-slate-200 text-slate-700">Sunflower (Plant Protein)</span>
                  <span className="text-[10px] font-bold bg-white px-2 py-0.5 rounded border border-slate-200 text-slate-700">Pea Shoots (Fiber &amp; Folate)</span>
                </div>
              </div>

              {/* ACTION CTA BUTTON */}
              <div className="mt-6 space-y-3">
                <button
                  onClick={handleSubscribe}
                  className="w-full py-4 bg-brand-primary hover:bg-brand-primaryDark text-white font-extrabold text-sm sm:text-base rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-2 group"
                >
                  <span>START {currentPlan.name.toUpperCase()} • ₹{currentPlan.price}</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>

                {/* Reassurance Micro-Copy */}
                <div className="flex items-center justify-center gap-4 text-[11px] text-slate-500 font-medium text-center">
                  <span className="flex items-center gap-1">
                    <RotateCcw className="w-3 h-3 text-brand-secondary" /> Pause / cancel anytime
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <Truck className="w-3 h-3 text-brand-secondary" /> 100% Free delivery
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <Lock className="w-3 h-3 text-brand-secondary" /> Safe payment
                  </span>
                </div>
              </div>

              {/* Harvest Cycle Notice */}
              <div className="mt-5 p-3 rounded-xl bg-amber-50/70 border border-amber-200/60 flex items-start gap-2.5 text-[11px] text-amber-900 leading-tight">
                <Info className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <p>
                  <strong>Hyperlocal Freshness Guarantee:</strong> Because we seed your trays custom to order with zero cold storage, your first delivery commences within 7-8 days of reserving.
                </p>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* 3. REPLACING 16 MULTIVITAMIN PILLS (IM8 CLINICAL ANGLE) */}
      <section className="py-16 bg-white border-y border-slate-200/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto space-y-3 mb-14">
            <span className="text-xs font-extrabold uppercase tracking-widest text-brand-primary bg-brand-secondaryLight/50 px-3.5 py-1 rounded-full">
              BIO-AVAILABLE CELLULAR SUPERFOOD
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-brand-textDark">
              Why Living Greens Beat Synthetic Pills Every Single Day
            </h2>
            <p className="text-sm text-brand-textLight leading-relaxed">
              Most multivitamins are synthetic chemical isolates with less than 15% bioavailability. FarmHour microgreens deliver live nutrients wrapped in natural biological enzymes that your body recognizes and absorbs immediately.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            <div className="bg-brand-bg rounded-3xl p-6 sm:p-8 border border-slate-200/80 relative space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-red-100 text-red-600 flex items-center justify-center font-bold text-lg">
                ✕
              </div>
              <h3 className="font-heading font-extrabold text-lg text-brand-textDark">
                Synthetic Multivitamins
              </h3>
              <ul className="space-y-2 text-xs text-slate-600">
                <li className="flex items-start gap-2">
                  <span className="text-red-500 font-bold">•</span>
                  <span>Synthetic petrochemical extracts with low human absorption</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-500 font-bold">•</span>
                  <span>Zero living enzymes — inert, dead powders in plastic capsules</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-500 font-bold">•</span>
                  <span>Can cause nausea, acid reflux, and kidney burden over time</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-500 font-bold">•</span>
                  <span>Costs ₹1,200 - ₹2,500/month for dead synthetic pills</span>
                </li>
              </ul>
            </div>

            <div className="bg-brand-bg rounded-3xl p-6 sm:p-8 border border-slate-200/80 relative space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center font-bold text-lg">
                ⚠️
              </div>
              <h3 className="font-heading font-extrabold text-lg text-brand-textDark">
                Mandi &amp; Grocery Greens
              </h3>
              <ul className="space-y-2 text-xs text-slate-600">
                <li className="flex items-start gap-2">
                  <span className="text-amber-600 font-bold">•</span>
                  <span>Harvested 5-7 days ago; lost over 60% of vital vitamins</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-amber-600 font-bold">•</span>
                  <span>Drenched in systemic pesticides, chemical washes &amp; canal water</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-amber-600 font-bold">•</span>
                  <span>Boiled or deep-fried in oil, destroying heat-sensitive enzymes</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-amber-600 font-bold">•</span>
                  <span>High wastage, muddy prep work, and uncertain hygiene</span>
                </li>
              </ul>
            </div>

            <div className="bg-gradient-to-b from-brand-primary/10 to-brand-secondaryLight/30 rounded-3xl p-6 sm:p-8 border-2 border-brand-primary shadow-lg relative space-y-4">
              <span className="absolute -top-3 right-6 bg-brand-primary text-white text-[9px] font-extrabold uppercase px-3 py-1 rounded-full shadow">
                THE LIVING GOLD STANDARD
              </span>
              <div className="w-12 h-12 rounded-2xl bg-brand-primary text-white flex items-center justify-center font-bold text-lg">
                ✓
              </div>
              <h3 className="font-heading font-extrabold text-lg text-brand-primary">
                FarmHour Daily Living Greens
              </h3>
              <ul className="space-y-2 text-xs text-brand-textDark font-medium">
                <li className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-brand-primary shrink-0 stroke-[3]" />
                  <span><strong>40x Higher Concentration</strong> of vitamins A, C, E, K &amp; zinc</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-brand-primary shrink-0 stroke-[3]" />
                  <span><strong>Active Living Enzymes:</strong> Eaten raw, crunching with pure biological life</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-brand-primary shrink-0 stroke-[3]" />
                  <span><strong>100% Pure RO Hydroponics:</strong> Zero soil, zero chemicals, zero pesticides</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-brand-primary shrink-0 stroke-[3]" />
                  <span><strong>Harvested in Morning:</strong> Delivered to your doorstep within 2-4 hours</span>
                </li>
              </ul>
            </div>

          </div>

        </div>
      </section>

      {/* 4. THE 4 PILLARS OF CELLULAR LONGEVITY */}
      <section className="py-16 md:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <span className="text-xs font-extrabold uppercase tracking-widest text-brand-primary bg-brand-primary/10 px-3 py-1 rounded-full">
            CLINICAL PHYTONUTRIENT DEFENSE
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-brand-textDark">
            The 4 Longevity Pillars in Every Box
          </h2>
          <p className="text-sm text-brand-textLight">
            Targeting the root causes of lifestyle decline in modern Indian households: metabolic fatigue, oxidative cell damage, and gut stagnation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          
          {/* Pillar 1 */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm hover:shadow-md transition-shadow space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-brand-secondaryLight text-brand-primary flex items-center justify-center">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="font-heading font-extrabold text-lg text-brand-textDark">
              Cellular DNA &amp; Detox
            </h3>
            <p className="text-xs text-brand-textLight leading-relaxed">
              Powered by <strong>Sulforaphane in Broccoli</strong>. Directly activates the body's internal Nrf2 antioxidant pathway to neutralize environmental toxins and protect cellular structures.
            </p>
            <div className="text-[11px] font-bold text-brand-primary bg-brand-secondaryLight/50 px-2.5 py-1 rounded-md inline-block">
              50x More Sulforaphane
            </div>
          </div>

          {/* Pillar 2 */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm hover:shadow-md transition-shadow space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-700 flex items-center justify-center">
              <Zap className="w-6 h-6" />
            </div>
            <h3 className="font-heading font-extrabold text-lg text-brand-textDark">
              Blood Sugar &amp; Insulin
            </h3>
            <p className="text-xs text-brand-textLight leading-relaxed">
              Powered by <strong>Glucosinolates in Radish</strong>. Helps modulate post-meal glucose spikes, reducing insulin fatigue caused by high-carbohydrate Indian rice and wheat diets.
            </p>
            <div className="text-[11px] font-bold text-amber-800 bg-amber-100/60 px-2.5 py-1 rounded-md inline-block">
              Blunts Carb Glycemic Spikes
            </div>
          </div>

          {/* Pillar 3 */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm hover:shadow-md transition-shadow space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center">
              <Heart className="w-6 h-6" />
            </div>
            <h3 className="font-heading font-extrabold text-lg text-brand-textDark">
              Heart &amp; Vascular Vitality
            </h3>
            <p className="text-xs text-brand-textLight leading-relaxed">
              Powered by <strong>Sunflower &amp; Pea Shoots</strong>. Packed with bioactive Folate, Potassium, and Vitamin E to promote arterial flexibility and cardiovascular health.
            </p>
            <div className="text-[11px] font-bold text-emerald-800 bg-emerald-100/60 px-2.5 py-1 rounded-md inline-block">
              Complete Plant-Based Proteins
            </div>
          </div>

          {/* Pillar 4 */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm hover:shadow-md transition-shadow space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-700 flex items-center justify-center">
              <Activity className="w-6 h-6" />
            </div>
            <h3 className="font-heading font-extrabold text-lg text-brand-textDark">
              Living Gut Enzymes
            </h3>
            <p className="text-xs text-brand-textLight leading-relaxed">
              Because they are eaten raw and unpasteurized, they supply natural digestive amylase and proteases that relieve heavy post-meal digestion and restore microbiome balance.
            </p>
            <div className="text-[11px] font-bold text-blue-800 bg-blue-100/60 px-2.5 py-1 rounded-md inline-block">
              Living Chlorophyll &amp; Enzymes
            </div>
          </div>

        </div>
      </section>

      {/* 5. 30-DAY LONGEVITY JOURNEY (IM8 INTERACTIVE TIMELINE) */}
      <section className="py-16 bg-white border-t border-slate-200/80">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
            <span className="text-xs font-extrabold uppercase tracking-widest text-brand-primary bg-brand-secondaryLight/50 px-3.5 py-1 rounded-full">
              THE 30-DAY TRANSFORMATION
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-brand-textDark">
              What Happens When You Eat Live Greens Every Day
            </h2>
            <p className="text-sm text-brand-textLight">
              Consistent micronutrient sufficiency creates compounding health shifts. Here is what our subscribers report over their first month.
            </p>
          </div>

          {/* Timeline Navigation Tabs */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mb-8">
            {timelineWeeks.map((item, idx) => (
              <button
                key={idx}
                onClick={() => setActiveTimelineWeek(idx)}
                className={`py-3.5 px-4 rounded-2xl font-heading font-extrabold text-xs sm:text-sm transition-all duration-200 text-center ${
                  activeTimelineWeek === idx
                    ? "bg-brand-primary text-white shadow-md scale-[1.02]"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                <div>{item.week}</div>
                <div className={`text-[10px] font-medium truncate ${activeTimelineWeek === idx ? "text-slate-200" : "text-slate-500"}`}>
                  {item.subtitle}
                </div>
              </button>
            ))}
          </div>

          {/* Active Timeline Card */}
          <div className="bg-brand-bg rounded-3xl p-6 sm:p-10 border border-slate-200/80 shadow-sm relative overflow-hidden">
            <div className="max-w-2xl space-y-4">
              <span className="inline-block text-xs font-extrabold uppercase bg-brand-primary/10 text-brand-primary px-3 py-1 rounded-full">
                {timelineWeeks[activeTimelineWeek].week} Milestone
              </span>
              <h3 className="font-heading text-2xl sm:text-3xl font-extrabold text-brand-textDark">
                {timelineWeeks[activeTimelineWeek].title}
              </h3>
              <p className="text-xs sm:text-sm text-brand-textLight leading-relaxed">
                {timelineWeeks[activeTimelineWeek].description}
              </p>

              <div className="space-y-2 pt-3">
                <span className="text-xs font-bold text-brand-textDark uppercase tracking-wider">Key Biological Shifts:</span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {timelineWeeks[activeTimelineWeek].highlights.map((point, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs font-semibold text-slate-700 bg-white p-2.5 rounded-xl border border-slate-200/60">
                      <CheckCircle className="w-4 h-4 text-brand-primary shrink-0" />
                      <span>{point}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 6. COMPREHENSIVE BENCHMARK COMPARISON TABLE */}
      <section className="py-16 md:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <span className="text-xs font-extrabold text-brand-primary uppercase tracking-widest bg-brand-primary/10 px-3.5 py-1 rounded-full">
            UNMATCHED VALUE &amp; PURITY
          </span>
          <h2 className="font-heading text-2xl sm:text-4xl font-extrabold text-brand-textDark">
            The FarmHour Benchmark
          </h2>
          <p className="text-xs sm:text-sm text-brand-textLight">
            See how our ₹999/mo Essential Plan compares against individual purchases and traditional market produce.
          </p>
        </div>

        <div className="bg-white rounded-3xl border border-slate-200 shadow-md overflow-hidden max-w-5xl mx-auto">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-xs sm:text-sm">
              <thead>
                <tr className="bg-brand-bg border-b border-slate-200 font-heading font-extrabold text-brand-textDark">
                  <th className="p-4 sm:p-5">Metric / Feature</th>
                  <th className="p-4 sm:p-5 text-brand-primary bg-brand-primary/5 font-extrabold border-x border-brand-primary/20">
                    <div className="flex items-center gap-1.5">
                      <Sprout className="w-4 h-4 text-brand-primary" />
                      <span>FarmHour Essential</span>
                    </div>
                  </th>
                  <th className="p-4 sm:p-5 text-slate-600">Single Pack Orders</th>
                  <th className="p-4 sm:p-5 text-slate-600">Store / Mandi Greens</th>
                  <th className="p-4 sm:p-5 text-slate-600">Synthetic Multivitamins</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
                <tr>
                  <td className="p-4 sm:p-5 font-bold text-brand-textDark">Monthly Investment</td>
                  <td className="p-4 sm:p-5 font-extrabold text-brand-primary bg-brand-primary/5 border-x border-brand-primary/20">₹999 / month</td>
                  <td className="p-4 sm:p-5">₹1,194 (6 packs + shipping)</td>
                  <td className="p-4 sm:p-5">₹600 - ₹900 / month</td>
                  <td className="p-4 sm:p-5">₹1,200 - ₹2,500 / month</td>
                </tr>
                <tr>
                  <td className="p-4 sm:p-5 font-bold text-brand-textDark">Delivery Frequency</td>
                  <td className="p-4 sm:p-5 font-extrabold text-brand-primary bg-brand-primary/5 border-x border-brand-primary/20">6 Fresh Deliveries / month</td>
                  <td className="p-4 sm:p-5">On-demand (manual booking)</td>
                  <td className="p-4 sm:p-5">Daily / Weekly grocery run</td>
                  <td className="p-4 sm:p-5">1 bottle / month</td>
                </tr>
                <tr>
                  <td className="p-4 sm:p-5 font-bold text-brand-textDark">Harvest to Kitchen Window</td>
                  <td className="p-4 sm:p-5 font-bold text-brand-primary bg-brand-primary/5 border-x border-brand-primary/20">2 - 4 Hours (Hyperlocal)</td>
                  <td className="p-4 sm:p-5">Subject to batch stock</td>
                  <td className="p-4 sm:p-5">5 - 8 Days in transit/storage</td>
                  <td className="p-4 sm:p-5">Manufactured months ago</td>
                </tr>
                <tr>
                  <td className="p-4 sm:p-5 font-bold text-brand-textDark">Chemical &amp; Pesticide Level</td>
                  <td className="p-4 sm:p-5 font-bold text-brand-primary bg-brand-primary/5 border-x border-brand-primary/20">0% (Pure RO Hydroponics)</td>
                  <td className="p-4 sm:p-5">0% (Pure RO Hydroponics)</td>
                  <td className="p-4 sm:p-5 text-red-600 font-semibold">High chemical residues</td>
                  <td className="p-4 sm:p-5">Chemical binders &amp; fillers</td>
                </tr>
                <tr>
                  <td className="p-4 sm:p-5 font-bold text-brand-textDark">Living Enzymes Present</td>
                  <td className="p-4 sm:p-5 font-bold text-brand-primary bg-brand-primary/5 border-x border-brand-primary/20">Yes (100% active living crops)</td>
                  <td className="p-4 sm:p-5">Yes</td>
                  <td className="p-4 sm:p-5">Mostly dead by cooking</td>
                  <td className="p-4 sm:p-5">None (Inert chemical powder)</td>
                </tr>
                <tr>
                  <td className="p-4 sm:p-5 font-bold text-brand-textDark">Welcome Gift &amp; Accessories</td>
                  <td className="p-4 sm:p-5 font-extrabold text-brand-primary bg-brand-primary/5 border-x border-brand-primary/20">FREE Kit (Crisper + Shears)</td>
                  <td className="p-4 sm:p-5">None</td>
                  <td className="p-4 sm:p-5">None</td>
                  <td className="p-4 sm:p-5">None</td>
                </tr>
                <tr>
                  <td className="p-4 sm:p-5 font-bold text-brand-textDark">Doorstep Delivery Fee</td>
                  <td className="p-4 sm:p-5 font-bold text-brand-primary bg-brand-primary/5 border-x border-brand-primary/20">100% FREE Always</td>
                  <td className="p-4 sm:p-5">₹30 per delivery</td>
                  <td className="p-4 sm:p-5">Transport / fuel costs</td>
                  <td className="p-4 sm:p-5">Courier shipping fees</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 7. SUBSCRIBER REVIEWS (LOCAL NELLORE & KAVALI VOICES) */}
      <section className="py-16 bg-white border-y border-slate-200/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto space-y-3 mb-14">
            <span className="text-xs font-extrabold uppercase tracking-widest text-brand-primary bg-brand-secondaryLight/50 px-3.5 py-1 rounded-full">
              REAL TRANSFORMATIONS
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-brand-textDark">
              Trusted by 420+ Households in Nellore &amp; Kavali
            </h2>
            <p className="text-sm text-brand-textLight">
              From busy IT professionals and young mothers to seniors managing diabetes.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            <div className="bg-brand-bg rounded-3xl p-6 border border-slate-200/80 space-y-4">
              <div className="flex text-brand-accent">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <p className="text-xs text-slate-700 italic leading-relaxed">
                "My father has had fluctuating fasting sugars for 8 years. Adding a handful of FarmHour radish and broccoli microgreens to his lunch every day has visibly smoothed out his post-meal spikes. The 6-delivery frequency means it is always crispy."
              </p>
              <div className="pt-2 border-t border-slate-200/60">
                <h4 className="font-heading font-extrabold text-sm text-brand-textDark">Dr. S. K. Reddy</h4>
                <p className="text-[11px] text-brand-textLight">Magunta Layout, Nellore • Subscriber for 5 Months</p>
              </div>
            </div>

            <div className="bg-brand-bg rounded-3xl p-6 border border-slate-200/80 space-y-4">
              <div className="flex text-brand-accent">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <p className="text-xs text-slate-700 italic leading-relaxed">
                "My 7-year-old son used to cry whenever cooked spinach was served. But he genuinely loves the crunch of sunflower shoots on his egg sandwiches and dosas! Knowing it's 100% soil-free and chemical-free gives me total peace of mind as a parent."
              </p>
              <div className="pt-2 border-t border-slate-200/60">
                <h4 className="font-heading font-extrabold text-sm text-brand-textDark">Priyanka V.</h4>
                <p className="text-[11px] text-brand-textLight">Mini Bypass Road, Nellore • Subscriber for 3 Months</p>
              </div>
            </div>

            <div className="bg-brand-bg rounded-3xl p-6 border border-slate-200/80 space-y-4">
              <div className="flex text-brand-accent">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <p className="text-xs text-slate-700 italic leading-relaxed">
                "I work long remote hours and was constantly feeling exhausted at 3 PM. Replaced my synthetic multivitamin tablets with FarmHour's Essential subscription. My digestion is lighter, skin is clearer, and the WhatsApp pause feature works seamlessly whenever I travel."
              </p>
              <div className="pt-2 border-t border-slate-200/60">
                <h4 className="font-heading font-extrabold text-sm text-brand-textDark">K. Venkatesh</h4>
                <p className="text-[11px] text-brand-textLight">Janathapet, Kavali • Subscriber for 6 Months</p>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* 8. SUBSCRIPTION FAQ ACCORDION */}
      <section className="py-16 md:py-24 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-3 mb-14">
          <span className="text-xs font-extrabold uppercase tracking-widest text-brand-primary bg-brand-primary/10 px-3 py-1 rounded-full">
            GOT QUESTIONS?
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-brand-textDark">
            Frequently Asked Questions
          </h2>
          <p className="text-xs sm:text-sm text-brand-textLight">
            Everything you need to know about starting, pausing, and enjoying your living microgreens.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={idx}
                className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden transition-colors"
              >
                <button
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 font-heading font-extrabold text-sm sm:text-base text-brand-textDark"
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-brand-primary shrink-0 transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-5 text-xs sm:text-sm text-brand-textLight leading-relaxed border-t border-slate-100 pt-3">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* 9. FINAL BOTTOM HERO CALL TO ACTION BANNER */}
      <section className="pb-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-brand-primaryDark rounded-[2.5rem] p-8 sm:p-14 text-white text-center relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-80 h-80 bg-brand-secondary/20 rounded-full blur-3xl pointer-events-none" />
          <div className="relative z-10 max-w-2xl mx-auto space-y-6">
            <span className="inline-block text-[10px] font-extrabold uppercase tracking-widest bg-brand-accent text-brand-textDark px-3.5 py-1 rounded-full">
              JOIN THE LIVING NUTRITION REVOLUTION
            </span>
            <h2 className="font-heading text-3xl sm:text-5xl font-extrabold leading-tight">
              Give Your Body the Shield It Deserves Every Day.
            </h2>
            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed max-w-xl mx-auto">
              6 fresh living harvests. Zero toxic pesticides. Harvested and delivered directly to your doorstep in Nellore &amp; Kavali.
            </p>
            <div className="pt-2">
              <button
                onClick={handleSubscribe}
                className="px-8 py-4 bg-brand-accent hover:bg-brand-accentDark text-brand-textDark font-extrabold text-base rounded-2xl shadow-xl transition-all duration-300 transform hover:-translate-y-0.5 inline-flex items-center gap-2"
              >
                <span>JOIN FARMHOUR ESSENTIAL • ₹999/MO</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
            <p className="text-[11px] text-slate-300">
              Free Subscriber Welcome Kit Included • Pause or Cancel Anytime
            </p>
          </div>
        </div>
      </section>

      {/* 10. STICKY MOBILE BOTTOM BAR (High-Converting Mobile CTA) */}
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 p-3 sm:hidden shadow-lg flex items-center justify-between gap-3">
        <div>
          <div className="text-[10px] font-bold text-slate-500 uppercase">
            {selectedPlan === "essential" ? "Essential Plan (6 Deliveries)" : "Family Plan (12 Packs)"}
          </div>
          <div className="font-heading font-extrabold text-lg text-brand-primary leading-tight">
            ₹{currentPlan.price} <span className="text-[11px] text-slate-500 font-normal">/mo</span>
          </div>
        </div>
        <button
          onClick={handleSubscribe}
          className="flex-1 py-3 px-4 bg-brand-primary text-white font-extrabold text-xs rounded-xl shadow-md flex items-center justify-center gap-1.5"
        >
          <span>SUBSCRIBE NOW</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

    </div>
  );
}
