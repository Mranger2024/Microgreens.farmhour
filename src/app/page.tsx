import React from "react";
import Link from "next/link";
import { TrustBadge } from "@/components/TrustBadge";
import { ProductCard, Product } from "@/components/ProductCard";
import { ArrowRight, Leaf, Shield, Sparkles, Sprout, TrendingUp, CheckCircle, Quote, HelpCircle, Zap, AlertTriangle } from "lucide-react";

// Mock products for preview
const previewProducts: Product[] = [
  {
    id: "broccoli-pack",
    name: "Broccoli Microgreens",
    price: 149,
    size: "50g",
    description: "Highly rich in Sulforaphane, a powerful antioxidant that supports cell health and reduces inflammation.",
    image: "https://images.unsplash.com/photo-1459162314928-9fe3e6c6fc43?q=80&w=600&auto=format&fit=crop",
    tag: "Top Seller",
  },
  {
    id: "radish-pack",
    name: "Radish Microgreens",
    price: 129,
    size: "50g",
    description: "Peppery, crisp, and loaded with digestive enzymes and Vitamin C. Adds an amazing punch to salads.",
    image: "https://images.unsplash.com/photo-1633133451255-5e7b18ba768a?q=80&w=600&auto=format&fit=crop",
    tag: "Fresh Harvest",
  },
  {
    id: "pea-shoots",
    name: "Pea Shoots",
    price: 149,
    size: "50g",
    description: "Sweet, crunchy, and packed with high protein and dietary fibers. Loved by kids and chefs alike.",
    image: "https://images.unsplash.com/photo-1647613233075-e0d5546b0f22?q=80&w=600&auto=format&fit=crop",
  },
];

export default function Home() {
  return (
    <div className="relative overflow-hidden">

      {/* 1. HERO SECTION */}
      <section className="relative bg-gradient-to-b from-brand-secondaryLight/25 via-white to-brand-bg pt-12 pb-8 md:py-26 overflow-hidden">
        {/* Abstract shapes for premium texture */}
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-brand-secondary/5 blur-[120px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[45%] h-[45%] rounded-full bg-brand-accent/5 blur-[100px]"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">

            {/* Left Column: Messaging & CTAs */}
            <div className="lg:col-span-7 space-y-5 text-center lg:text-left">
              {/* Trust Badge above the fold */}
              <div className="flex justify-center lg:justify-start">
                <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-brand-primary/10 border border-brand-primary/15 text-xs font-bold text-brand-primary">
                  <Sparkles className="w-3.5 h-3.5" /> One Habit That Changes Your Life
                </span>
              </div>

              <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-extrabold text-brand-textDark leading-tight tracking-tight">
                Fresh Microgreens <br />
                <span className="gradient-text">Delivered Within Hours</span> <br />
                of Harvest
              </h1>

              <p className="text-base sm:text-lg text-brand-textLight max-w-2xl mx-auto lg:mx-0 leading-relaxed font-medium">
                Over <strong className="text-brand-textDark font-semibold">82% of Indians</strong> suffer from hidden cellular malnutrition despite full meals. Our bodies are starved of vital living enzymes. FarmHour delivers fresh microgreens with up to <strong className="text-brand-textDark font-semibold">40x more Sulforaphane, antioxidants, and active vitamins</strong>—delivered fresh harvest across <strong className="text-brand-textDark font-semibold">Nellore & Kavali</strong>.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start items-center">
                <Link
                  href="/subscriptions"
                  className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-2xl bg-brand-primary hover:bg-brand-primaryDark text-white text-base font-extrabold shadow-md hover:shadow-lg transition-all duration-300 gap-2 group"
                >
                  Start Subscription
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  href="/shop"
                  className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-2xl bg-white border border-slate-200 hover:bg-slate-50 text-brand-textDark text-base font-bold shadow-sm transition-all duration-200"
                >
                  Shop Fresh Packs
                </Link>
              </div>

              

              {/* Trust badges row */}
              <div className="pt-6 border-t border-slate-100/80">
                <TrustBadge compact={true} />
              </div>
            </div>

            {/* Right Column: Premium Visuals */}
            <div className="lg:col-span-5 relative">
              <div className="relative mx-auto max-w-[450px] aspect-square rounded-[2.5rem] overflow-hidden border-8 border-white shadow-2xl bg-slate-100 flex items-center justify-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="https://images.unsplash.com/photo-1540420773420-3366772f4999?q=80&w=600&auto=format&fit=crop"
                  alt="Fresh Microgreens harvest"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent"></div>
                <div className="absolute bottom-6 left-6 right-6 text-white text-left">
                  <div className="flex items-center gap-1.5 mb-1 bg-white/20 backdrop-blur-md px-2.5 py-0.5 rounded-full w-max text-[9px] font-extrabold tracking-wider uppercase">
                    <Sprout className="w-3 h-3 text-brand-accent" /> Live Farm Photo
                  </div>
                  <h3 className="font-heading text-lg font-bold">Pesticide-Free</h3>
                  <p className="text-xs text-slate-200 mt-0.5">Grown with care and hygiene </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 3. DRAMATIC COMPARISON: 1 HANDFUL VS 1 BUCKET */}
      <section className="py-20 bg-brand-bg border-y border-slate-100">
        <div className="max-w-[90rem] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-xs font-bold text-brand-primary uppercase tracking-widest bg-brand-primary/10 px-3.5 py-1.5 rounded-full inline-flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5 text-brand-primary" /> Potency Comparison
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-brand-textDark">
              1 Handful of Living Microgreens <br />
              <span className="text-brand-primary">Outperforms a Bucket of Cooked Veggies</span>
            </h2>
            <p className="text-sm sm:text-base text-brand-textLight">
              Why forcing kids and elders to eat big bowls of boiled vegetables fails, and how a crunchy 30g serving delivers complete daily cellular protection.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto items-stretch">
            {/* The FarmHour Advantage */}
            <div className="bg-white rounded-[2.5rem] p-8 sm:p-10 border-2 border-brand-primary shadow-xl relative overflow-hidden flex flex-col justify-between">
              <div className="absolute top-0 right-0 bg-brand-primary text-white text-[10px] font-extrabold uppercase px-4 py-1.5 rounded-bl-2xl">
                The Living Gold Standard
              </div>
              <div className="space-y-6">
                <div>
                  <span className="text-xs font-bold text-brand-primary uppercase tracking-wider">FarmHour Hydroponics</span>
                  <h3 className="font-heading text-2xl font-extrabold text-brand-textDark mt-1">
                    1 Handful (30g) Living Microgreens
                  </h3>
                </div>

                <div className="space-y-4 text-xs sm:text-sm text-slate-700">
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-brand-primary shrink-0 mt-0.5" />
                    <p><strong className="text-brand-textDark">40x - 50x Bioavailable Sulforaphane:</strong> Neutralizes carcinogens, aids liver detox, and reduces systemic vascular inflammation.</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-brand-primary shrink-0 mt-0.5" />
                    <p><strong className="text-brand-textDark">100% Living Active Enzymes:</strong> Cut from live beds and delivered within 2–4 hours of harvest—still respirating and active.</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-brand-primary shrink-0 mt-0.5" />
                    <p><strong className="text-brand-textDark">Guaranteed Zero Pesticides:</strong> Grown in sterilized organic medium using RO water in temperature-controlled indoor vertical racks.</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-brand-primary shrink-0 mt-0.5" />
                    <p><strong className="text-brand-textDark">Kid-Approved Taste:</strong> Sweet, tender, and crunchy. Children happily eat it sprinkled over dosas, eggs, dal-rice, and sandwiches.</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-100 flex items-center justify-between bg-brand-secondaryLight/20 p-4 rounded-2xl">
                <div>
                  <p className="text-xs font-bold text-brand-textDark">Daily Serving Cost:</p>
                  <p className="text-[11px] text-slate-500">Less than a roadside snack</p>
                </div>
                <span className="text-2xl font-extrabold text-brand-primary">~₹33 / day</span>
              </div>
            </div>

            {/* The Market Greens Problem */}
            <div className="bg-slate-50 rounded-[2.5rem] p-8 sm:p-10 border border-slate-200/80 shadow-sm relative overflow-hidden flex flex-col justify-between">
              <div className="space-y-6">
                <div>
                  <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Supermarket & Mandi Produce</span>
                  <h3 className="font-heading text-2xl font-extrabold text-slate-700 mt-1">
                    1.5 kg of Market Cooked Greens
                  </h3>
                </div>

                <div className="space-y-4 text-xs sm:text-sm text-slate-600">
                  <div className="flex items-start gap-3">
                    <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                    <p><strong className="text-slate-800">Severe Nutrient Depletion:</strong> Stored for 5–8 days in transit and cold storage, losing up to 70% of sensitive vitamins before you buy.</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                    <p><strong className="text-slate-800">Boiling Kills Vital Enzymes:</strong> Frying in oil or pressure cooking destroys heat-sensitive glucosinolates and active vitamin C.</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                    <p><strong className="text-slate-800">Chemical Pesticide Residue:</strong> Standard farms use repeated chemical sprays that seep through soil and plant tissues.</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                    <p><strong className="text-slate-800">Dinner Table Battles:</strong> Children and family members dread eating big bowls of bitter, limp greens every day.</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-200 flex items-center justify-between p-4 rounded-2xl bg-white border border-slate-200/60">
                <div>
                  <p className="text-xs font-bold text-slate-700">Effective Cost & Waste:</p>
                  <p className="text-[11px] text-slate-500">Includes spoilage & trimming loss</p>
                </div>
                <span className="text-xl font-extrabold text-slate-600">High Waste + Chemicals</span>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* 2. BENEFITS SECTION */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-xs font-bold text-brand-secondary uppercase tracking-widest bg-brand-secondaryLight/30 px-3 py-1 rounded-full">
              Why Choose Microgreens?
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-brand-textDark">
              Purity and Power in Every Leaf
            </h2>
            <p className="text-sm text-brand-textLight">
              Experience the health transition with crops grown under absolute sanitary conditions, without pesticides or soil contamination.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Benefit 1 */}
            <div className="p-8 rounded-3xl bg-brand-bg border border-slate-100 hover-card flex flex-col justify-between">
              <div className="p-4 bg-brand-secondaryLight/50 text-brand-primary rounded-2xl w-max mb-6">
                <TrendingUp className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-heading text-lg font-bold text-brand-textDark mb-2">40x More Nutrients</h3>
                <p className="text-xs text-brand-textLight leading-relaxed">
                  Scientific studies show microgreens contain up to 40 times higher concentration of essential vitamins, minerals, and antioxidants compared to mature vegetables.
                </p>
              </div>
            </div>

            {/* Benefit 2 */}
            <div className="p-8 rounded-3xl bg-brand-bg border border-slate-100 hover-card flex flex-col justify-between">
              <div className="p-4 bg-brand-secondaryLight/50 text-brand-primary rounded-2xl w-max mb-6">
                <Leaf className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-heading text-lg font-bold text-brand-textDark mb-2">Harvested Same Day</h3>
                <p className="text-xs text-brand-textLight leading-relaxed">
                  We don't cold-store for weeks. We clip the microgreens on the morning of delivery and hand them to you within hours at peak vitality.
                </p>
              </div>
            </div>

            {/* Benefit 3 */}
            <div className="p-8 rounded-3xl bg-brand-bg border border-slate-100 hover-card flex flex-col justify-between">
              <div className="p-4 bg-brand-secondaryLight/50 text-brand-primary rounded-2xl w-max mb-6">
                <Shield className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-heading text-lg font-bold text-brand-textDark mb-2">Pesticide Free</h3>
                <p className="text-xs text-brand-textLight leading-relaxed">
                  Grown in state-of-the-art indoor climate farms. No chemical runoff, zero soil contamination, and absolutely no synthetic pesticides or herbicides.
                </p>
              </div>
            </div>

            {/* Benefit 4 */}
            <div className="p-8 rounded-3xl bg-brand-bg border border-slate-100 hover-card flex flex-col justify-between">
              <div className="p-4 bg-brand-secondaryLight/50 text-brand-primary rounded-2xl w-max mb-6">
                <Sprout className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-heading text-lg font-bold text-brand-textDark mb-2">Locally Cultivated</h3>
                <p className="text-xs text-brand-textLight leading-relaxed">
                  Grown in Nellore and Kavali. Supporting local agriculture, minimizing transport pollution, and ensuring maximum freshness for Andhra families.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. HOW IT WORKS */}
      <section className="py-20 bg-brand-bg border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-xs font-bold text-brand-primary uppercase tracking-widest bg-brand-primary/10 px-3 py-1 rounded-full">
              Logistics
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-brand-textDark">
              Seed to Doorstep in 4 Steps
            </h2>
            <p className="text-sm text-brand-textLight">
              Our automated D2C pipeline makes getting daily fresh nutrition completely seamless.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
            {/* Connecting line for desktop */}
            <div className="hidden md:block absolute top-[2.2rem] left-[15%] right-[15%] h-0.5 bg-slate-200 z-0"></div>

            {/* Step 1 */}
            <div className="relative z-10 text-center space-y-4">
              <div className="w-12 h-12 rounded-full bg-brand-primary text-white font-heading font-extrabold flex items-center justify-center mx-auto text-lg border-4 border-white shadow-md">
                1
              </div>
              <h3 className="font-heading text-base font-extrabold text-brand-textDark">Subscribe</h3>
              <p className="text-xs text-brand-textLight px-4">
                Choose the FarmHour Essential subscription or select individual single packs.
              </p>
            </div>

            {/* Step 2 */}
            <div className="relative z-10 text-center space-y-4">
              <div className="w-12 h-12 rounded-full bg-brand-primary text-white font-heading font-extrabold flex items-center justify-center mx-auto text-lg border-4 border-white shadow-md">
                2
              </div>
              <h3 className="font-heading text-base font-extrabold text-brand-textDark">We Grow</h3>
              <p className="text-xs text-brand-textLight px-4">
                We seed and grow the greens in our customized vertical racks under optimized LED spectra.
              </p>
            </div>

            {/* Step 3 */}
            <div className="relative z-10 text-center space-y-4">
              <div className="w-12 h-12 rounded-full bg-brand-primary text-white font-heading font-extrabold flex items-center justify-center mx-auto text-lg border-4 border-white shadow-md">
                3
              </div>
              <h3 className="font-heading text-base font-extrabold text-brand-textDark">We Harvest</h3>
              <p className="text-xs text-brand-textLight px-4">
                Our growers hand-harvest the crops on the day of delivery at the peak nutritional state.
              </p>
            </div>

            {/* Step 4 */}
            <div className="relative z-10 text-center space-y-4">
              <div className="w-12 h-12 rounded-full bg-brand-primary text-white font-heading font-extrabold flex items-center justify-center mx-auto text-lg border-4 border-white shadow-md">
                4
              </div>
              <h3 className="font-heading text-base font-extrabold text-brand-textDark">We Deliver</h3>
              <p className="text-xs text-brand-textLight px-4">
                Delivered straight to your doorstep in Nellore or Kavali within hours of being cut.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. SUBSCRIPTION BANNER */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="gradient-bg rounded-[2.5rem] p-8 md:p-16 text-white relative overflow-hidden shadow-2xl">
            {/* Decorative background visual elements */}
            <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-white/5 blur-3xl"></div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
              <div className="lg:col-span-7 space-y-6">
                <span className="inline-block text-[10px] font-extrabold uppercase bg-white/20 text-brand-accent px-3 py-1 rounded-full">
                  Subscribers' Choice
                </span>
                <h2 className="font-heading text-3xl sm:text-5xl font-extrabold leading-tight">
                  Join the FarmHour Essential Plan
                </h2>
                <p className="text-sm sm:text-base text-slate-100 max-w-xl leading-relaxed">
                  Never run out of nutrition. Get scheduled deliveries of fresh organic microgreens twice every week. Free home delivery and priority harvest slot guarantee.
                </p>
                <div className="grid grid-cols-2 gap-4 text-xs font-semibold pt-4">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-brand-accent" /> 6 Deliveries/mo
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-brand-accent" /> Rotating Microgreens Mix
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-brand-accent" /> Scheduled Weekly Deliveries
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-brand-accent" /> Free Local Home Delivery
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 flex justify-center">
                <div className="bg-white rounded-3xl p-8 text-brand-textDark max-w-sm w-full border border-white/20 shadow-xl flex flex-col justify-between">
                  <div className="text-center pb-6 border-b border-slate-100">
                    <h3 className="font-heading text-lg font-bold text-slate-500">FarmHour Essential</h3>
                    <div className="flex items-baseline justify-center gap-1 mt-2">
                      <span className="text-3xl sm:text-4xl font-extrabold text-brand-primary">₹999</span>
                      <span className="text-xs font-bold text-brand-textLight">/month</span>
                    </div>
                    <p className="text-[10px] font-bold text-brand-secondary bg-brand-secondaryLight/30 px-2.5 py-0.5 rounded-full w-max mx-auto mt-2.5">
                      Save ₹180 compared to single packs
                    </p>
                  </div>
                  <div className="py-6 space-y-3.5 text-xs">
                    <div className="flex justify-between">
                      <span className="text-brand-textLight">Weekly Mix Example:</span>
                      <span className="font-extrabold text-brand-textDark">Broccoli & Radish</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-brand-textLight">Total Deliveries:</span>
                      <span className="font-bold text-brand-textDark">6 Packs</span>
                    </div>
                  </div>
                  <Link
                    href="/subscriptions"
                    className="w-full py-4 text-center bg-brand-primary hover:bg-brand-primaryDark text-white font-extrabold rounded-2xl shadow-md transition-all duration-300"
                  >
                    Subscribe Now
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. PRODUCT PREVIEW SECTION */}
      <section className="py-20 bg-brand-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between mb-16 gap-4">
            <div className="space-y-4">
              <span className="text-xs font-bold text-brand-secondary uppercase tracking-widest bg-brand-secondaryLight/30 px-3 py-1 rounded-full">
                Single Packs
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-brand-textDark">
                Harvest Fresh Single Packs
              </h2>
              <p className="text-sm text-brand-textLight">
                Want to try it out? Pick single packs to test our variety and taste.
              </p>
            </div>
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 text-sm font-extrabold text-brand-primary hover:text-brand-primaryDark transition-colors group"
            >
              See All Packs
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-6 lg:gap-8">
            {previewProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 6. SOCIAL PROOF & TESTIMONIALS */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-xs font-bold text-brand-primary uppercase tracking-widest bg-brand-primary/10 px-3 py-1 rounded-full">
              Testimonials
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-brand-textDark">
              Trusted by Local Experts & Families
            </h2>
            <p className="text-sm text-brand-textLight">
              Read how fresh microgreens are making health improvements across Nellore and Kavali.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Testimonial 1 */}
            <div className="bg-brand-bg rounded-3xl p-8 border border-slate-100 relative">
              <Quote className="absolute top-6 right-6 w-8 h-8 text-brand-secondaryLight opacity-50" />
              <div className="flex items-center gap-1.5 text-brand-accentDark mb-4">
                {/* 5 stars */}
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                  </svg>
                ))}
              </div>
              <p className="text-xs text-brand-textLight italic leading-relaxed mb-6">
                "As a clinical nutritionist in Nellore, I often prescribe broccoli microgreens to patients battling chronic inflammation and insulin resistance. FarmHour's same-day harvest guarantee makes a massive difference because local shelf life and vitamins deteriorate quickly in standard transport."
              </p>
              <div>
                <h4 className="text-sm font-extrabold text-brand-textDark">Dr. Srividya K.</h4>
                <p className="text-[10px] text-brand-secondary font-bold uppercase tracking-wider mt-0.5">
                  Consultant Nutritionist, Nellore
                </p>
              </div>
            </div>

            {/* Testimonial 2 */}
            <div className="bg-brand-bg rounded-3xl p-8 border border-slate-100 relative">
              <Quote className="absolute top-6 right-6 w-8 h-8 text-brand-secondaryLight opacity-50" />
              <div className="flex items-center gap-1.5 text-brand-accentDark mb-4">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                  </svg>
                ))}
              </div>
              <p className="text-xs text-brand-textLight italic leading-relaxed mb-6">
                "The crisp texture and concentrated flavors of FarmHour's radish microgreens and pea shoots are spectacular. We use them for garnish and flavor additions at my kitchen in Kavali. They are consistently clean, vibrant, and delivered fresh."
              </p>
              <div>
                <h4 className="text-sm font-extrabold text-brand-textDark">Chef Ramesh G.</h4>
                <p className="text-[10px] text-brand-secondary font-bold uppercase tracking-wider mt-0.5">
                  Executive Chef, Kavali Restaurant
                </p>
              </div>
            </div>

            {/* Testimonial 3 */}
            <div className="bg-brand-bg rounded-3xl p-8 border border-slate-100 relative">
              <Quote className="absolute top-6 right-6 w-8 h-8 text-brand-secondaryLight opacity-50" />
              <div className="flex items-center gap-1.5 text-brand-accentDark mb-4">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                  </svg>
                ))}
              </div>
              <p className="text-xs text-brand-textLight italic leading-relaxed mb-6">
                "I started the FarmHour Essential subscription for my family two months ago. My kids absolutely love the sweet pea shoots! Getting fresh greens delivered twice a week makes it so easy to include nutrient-dense salads in their daily meals."
              </p>
              <div>
                <h4 className="text-sm font-extrabold text-brand-textDark">Sunitha Reddy</h4>
                <p className="text-[10px] text-brand-secondary font-bold uppercase tracking-wider mt-0.5">
                  Mother of Two, Nellore
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. FAQ PREVIEW */}
      <section className="py-20 bg-brand-bg border-t border-slate-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 space-y-4">
            <span className="text-xs font-bold text-brand-primary uppercase tracking-widest bg-brand-primary/10 px-3 py-1 rounded-full">
              FAQ Preview
            </span>
            <h2 className="font-heading text-3xl font-extrabold text-brand-textDark">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-4 bg-white p-6 md:p-8 rounded-3xl border border-slate-100">
            {/* Q1 */}
            <details className="group border-b border-slate-100 pb-4 [&_summary::-webkit-details-marker]:hidden">
              <summary className="flex items-center justify-between cursor-pointer focus:outline-none">
                <h3 className="font-heading text-sm sm:text-base font-bold text-brand-textDark">
                  What makes microgreens different from regular vegetables?
                </h3>
                <span className="transition-transform group-open:-rotate-180 p-1 bg-brand-bg rounded-full text-brand-primary">
                  <HelpCircle className="w-4 h-4" />
                </span>
              </summary>
              <p className="text-xs text-brand-textLight leading-relaxed mt-2.5 pl-1">
                Microgreens are young seedlings harvested just after the cotyledon leaves develop (usually within 7-14 days). Research shows that in this early growth phase, they contain up to 40 times higher concentrations of essential vitamins and enzymes than mature vegetables.
              </p>
            </details>

            {/* Q2 */}
            <details className="group border-b border-slate-100 pb-4 pt-4 [&_summary::-webkit-details-marker]:hidden">
              <summary className="flex items-center justify-between cursor-pointer focus:outline-none">
                <h3 className="font-heading text-sm sm:text-base font-bold text-brand-textDark">
                  Are your microgreens pesticide-free?
                </h3>
                <span className="transition-transform group-open:-rotate-180 p-1 bg-brand-bg rounded-full text-brand-primary">
                  <HelpCircle className="w-4 h-4" />
                </span>
              </summary>
              <p className="text-xs text-brand-textLight leading-relaxed mt-2.5 pl-1">
                Yes, absolutely! All our microgreens are grown in a soil-free hydroponic medium inside controlled indoor vertical farms. We use pure, RO-filtered water and organic coco-coir. We use zero pesticides, herbicides, or synthetic growth fertilizers.
              </p>
            </details>

            {/* Q3 */}
            <details className="group border-b border-slate-100 pb-4 pt-4 [&_summary::-webkit-details-marker]:hidden">
              <summary className="flex items-center justify-between cursor-pointer focus:outline-none">
                <h3 className="font-heading text-sm sm:text-base font-bold text-brand-textDark">
                  How does the FarmHour Essential subscription work?
                </h3>
                <span className="transition-transform group-open:-rotate-180 p-1 bg-brand-bg rounded-full text-brand-primary">
                  <HelpCircle className="w-4 h-4" />
                </span>
              </summary>
              <p className="text-xs text-brand-textLight leading-relaxed mt-2.5 pl-1">
                The FarmHour Essential subscription costs ₹999/month and includes 6 deliveries per month. In each delivery, you receive a rotating variety of fresh microgreens (e.g. broccoli, radish, sunflower shoots, pea shoots, or our signature mix) cut that very morning. Delivery is completely free.
              </p>
            </details>

            {/* Q4 */}
            <details className="group pb-2 pt-4 [&_summary::-webkit-details-marker]:hidden">
              <summary className="flex items-center justify-between cursor-pointer focus:outline-none">
                <h3 className="font-heading text-sm sm:text-base font-bold text-brand-textDark">
                  How long do the microgreens stay fresh?
                </h3>
                <span className="transition-transform group-open:-rotate-180 p-1 bg-brand-bg rounded-full text-brand-primary">
                  <HelpCircle className="w-4 h-4" />
                </span>
              </summary>
              <p className="text-xs text-brand-textLight leading-relaxed mt-2.5 pl-1">
                Because we deliver within hours of harvest, our microgreens stay crisp and nutrient-rich for up to 7 to 9 days when stored in an airtight container in your refrigerator's vegetable drawer.
              </p>
            </details>
          </div>

          <div className="text-center mt-10">
            <Link
              href="/faq"
              className="inline-flex items-center justify-center px-6 py-3 border border-brand-primary hover:bg-brand-primary hover:text-white text-brand-primary text-xs font-extrabold rounded-full transition-all duration-300"
            >
              View All 30+ FAQs
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
