"use client";

import React from "react";
import { useCart } from "@/context/CartContext";
import { CheckCircle, ShieldAlert, Award, Sprout, ShoppingBag, ArrowRight } from "lucide-react";

export default function SubscriptionsPage() {
  const { setSubscription } = useCart();

  const handleSubscribe = () => {
    setSubscription({
      id: "farmhour-essential",
      name: "FarmHour Essential",
      price: 999,
      deliveries: 8,
      frequency: "2 deliveries per week",
    });
  };

  const benefitsList = [
    "8 Fresh Deliveries per Month (6 + 2 EXTRA FREE)",
    "2 Deliveries per Week (Every Tuesday & Friday)",
    "Same-Day Harvest Guarantee (within hours)",
    "Rotating Varieties (Broccoli, Radish, Sunflower, Pea Shoots, Mustard, Mixes)",
    "Sterilized Organic Cocopeat Cultivation",
    "Free Local Delivery (Nellore & Kavali)",
    "Priority Allocation (Your harvest is guaranteed)",
  ];

  return (
    <div className="py-12 md:py-20 bg-brand-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-bold text-brand-primary uppercase tracking-widest bg-brand-primary/10 px-3 py-1 rounded-full">
            Subscription Plans
          </span>
          <h1 className="font-heading text-4xl sm:text-5xl font-extrabold text-brand-textDark">
            Eat Fresh Nutrition Every Week
          </h1>
          <p className="text-sm text-brand-textLight">
            Maintain consistent healthy eating habits. Our subscriptions ensure you get fresh, pesticide-free microgreens delivered right after harvest.
          </p>
        </div>

        {/* Subscription Plan details */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20">
          
          {/* Details Column */}
          <div className="lg:col-span-6 space-y-6">
            <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-brand-textDark">
              FarmHour Essential Package
            </h2>
            <p className="text-sm text-brand-textLight leading-relaxed">
              Our core plan is carefully calibrated to supply a family of two to three with sufficient micronutrients throughout the month. Since shelf-stored microgreens lose up to 50% of vitamins within days, we deliver twice a week to keep your supply constantly fresh.
            </p>

            <div className="space-y-3 pt-2">
              {benefitsList.map((benefit, idx) => (
                <div key={idx} className="flex items-start gap-2 text-xs font-semibold text-brand-textDark">
                  <CheckCircle className="w-4.5 h-4.5 text-brand-primary shrink-0 mt-0.5" />
                  <span>{benefit}</span>
                </div>
              ))}
            </div>

            <div className="p-4 bg-brand-secondaryLight/20 rounded-2xl border border-brand-secondary/20 flex gap-3 text-xs text-brand-primary font-medium">
              <Award className="w-5 h-5 shrink-0 mt-0.5" />
              <p>
                <strong>Priority Harvest Guarantee:</strong> In case of heavy demand or seed shortfalls, subscribers always receive allocation preference over single-pack buyers.
              </p>
            </div>
          </div>

          {/* Pricing Card Column */}
          <div className="lg:col-span-6 flex justify-center">
            <div className="bg-white rounded-[2.5rem] p-8 md:p-12 border border-slate-100 shadow-xl max-w-md w-full relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 rounded-full bg-brand-accent/20 blur-2xl"></div>
              
              <div className="relative z-10 text-center space-y-6">
                <span className="inline-block text-[10px] font-extrabold uppercase bg-brand-primary text-white px-3 py-1 rounded-full">
                  Subscribers' Choice
                </span>
                <h3 className="font-heading text-xl font-extrabold text-brand-textDark">FarmHour Essential</h3>
                <p className="text-xs text-brand-textLight">Ideal for families focused on regular nutritional health</p>

                <div className="flex items-baseline justify-center gap-1 border-y border-slate-100 py-6">
                  <span className="text-5xl font-extrabold text-brand-primary">₹999</span>
                  <span className="text-sm font-bold text-brand-textLight">/month</span>
                </div>

                <ul className="text-left space-y-3.5 text-xs font-semibold text-slate-600">
                  <li className="flex items-center gap-2 text-brand-primary font-bold">
                    <CheckCircle className="w-4 h-4 text-brand-primary" /> 8 Deliveries/mo (6 + 2 EXTRA FREE)
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-brand-secondary" /> 2 deliveries/week (Tues & Fri)
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-brand-secondary" /> Rotational Microgreens Mix
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-brand-secondary" /> Free Local Home Delivery
                  </li>
                </ul>

                <button
                  onClick={handleSubscribe}
                  className="w-full py-4 bg-brand-primary hover:bg-brand-primaryDark text-white font-extrabold rounded-2xl shadow-md hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-2 group"
                >
                  Join FarmHour Essential
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>

                <p className="text-[10px] text-brand-textLight">
                  No hidden fees. Cancel or pause deliveries anytime with 48-hour notice.
                </p>
              </div>
            </div>
          </div>

        </div>

        {/* Comparison Table 1: One-time vs Subscription */}
        <div className="mt-20">
          <div className="text-center mb-10 max-w-md mx-auto">
            <h3 className="font-heading text-xl sm:text-2xl font-extrabold text-brand-textDark">
              One-Time Purchase vs. Subscriptions
            </h3>
            <p className="text-xs text-brand-textLight mt-2">
              Why 92% of our regular consumers prefer subscribing over individual purchases.
            </p>
          </div>

          <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden max-w-3xl mx-auto">
            <table className="w-full border-collapse text-left text-xs sm:text-sm">
              <thead>
                <tr className="bg-brand-bg border-b border-slate-100 font-heading font-extrabold text-brand-textDark">
                  <th className="p-4 sm:p-6">Feature Comparison</th>
                  <th className="p-4 sm:p-6 text-brand-textLight">One-Time Pack</th>
                  <th className="p-4 sm:p-6 text-brand-primary font-extrabold">FarmHour Subscription</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
                <tr>
                  <td className="p-4 sm:p-6 font-bold text-brand-textDark">Pricing Structure</td>
                  <td className="p-4 sm:p-6">Higher Cost (₹149/pack + Delivery)</td>
                  <td className="p-4 sm:p-6 text-brand-primary font-bold">Lower Cost (₹124.8/pack equivalent + FREE Delivery)</td>
                </tr>
                <tr>
                  <td className="p-4 sm:p-6 font-bold text-brand-textDark">Harvest Guarantee</td>
                  <td className="p-4 sm:p-6">Subject to availability (First-come first-served)</td>
                  <td className="p-4 sm:p-6 text-brand-primary font-bold">Priority allocation (Guaranteed harvest slots)</td>
                </tr>
                <tr>
                  <td className="p-4 sm:p-6 font-bold text-brand-textDark">Delivery Schedule</td>
                  <td className="p-4 sm:p-6">Manual booking each time</td>
                  <td className="p-4 sm:p-6 text-brand-primary font-bold">Scheduled deliveries (Every Tuesday & Friday)</td>
                </tr>
                <tr>
                  <td className="p-4 sm:p-6 font-bold text-brand-textDark">Variety Availability</td>
                  <td className="p-4 sm:p-6">Limited to stocks available at order time</td>
                  <td className="p-4 sm:p-6 text-brand-primary font-bold">Rotational Mix (Enjoy all 6 seed varieties)</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Comparison Table 2: Market Competitor Benchmark */}
        <div className="mt-20">
          <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
            <span className="text-[10px] font-extrabold text-brand-primary uppercase tracking-widest bg-brand-primary/10 px-3 py-1 rounded-full">
              Value Breakdown
            </span>
            <h3 className="font-heading text-xl sm:text-3xl font-extrabold text-brand-textDark">
              How FarmHour Compares in the Market
            </h3>
            <p className="text-xs text-brand-textLight">
              See why our ₹999/month Essential Plan delivers unmatched frequency, volume, and freshness compared to regional microgreens suppliers.
            </p>
          </div>

          <div className="bg-white rounded-3xl border border-slate-100 shadow-md overflow-hidden max-w-5xl mx-auto">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left text-xs sm:text-sm">
                <thead>
                  <tr className="bg-brand-bg border-b border-slate-200 font-heading font-extrabold text-brand-textDark">
                    <th className="p-4 sm:p-5">Metric / Feature</th>
                    <th className="p-4 sm:p-5 text-brand-primary bg-brand-primary/5 font-extrabold border-x border-brand-primary/15">
                      <div className="flex items-center gap-1.5">
                        <Sprout className="w-4 h-4 text-brand-primary" />
                        <span>FarmHour Essential</span>
                      </div>
                    </th>
                    <th className="p-4 sm:p-5 text-slate-600">Regional Metro Growers</th>
                    <th className="p-4 sm:p-5 text-slate-600">Inter-City Courier Farms</th>
                    <th className="p-4 sm:p-5 text-slate-600">Standard Organic Vendors</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
                  <tr>
                    <td className="p-4 sm:p-5 font-bold text-brand-textDark">Monthly Subscription Price</td>
                    <td className="p-4 sm:p-5 font-extrabold text-brand-primary bg-brand-primary/5 border-x border-brand-primary/15">₹999 / month</td>
                    <td className="p-4 sm:p-5">₹999 / month</td>
                    <td className="p-4 sm:p-5">₹999 / month</td>
                    <td className="p-4 sm:p-5">₹999 - ₹1,200 / month</td>
                  </tr>
                  <tr>
                    <td className="p-4 sm:p-5 font-bold text-brand-textDark">Quantity Per Delivery</td>
                    <td className="p-4 sm:p-5 font-extrabold text-brand-primary bg-brand-primary/5 border-x border-brand-primary/15">100g per delivery</td>
                    <td className="p-4 sm:p-5">100g per delivery</td>
                    <td className="p-4 sm:p-5">100g per delivery</td>
                    <td className="p-4 sm:p-5">50g - 100g per delivery</td>
                  </tr>
                  <tr>
                    <td className="p-4 sm:p-5 font-bold text-brand-textDark">Number of Deliveries</td>
                    <td className="p-4 sm:p-5 font-extrabold text-brand-primary bg-brand-primary/5 border-x border-brand-primary/15">8 Deliveries (6 + 2 EXTRA FREE)</td>
                    <td className="p-4 sm:p-5">4 Deliveries / month</td>
                    <td className="p-4 sm:p-5">4 Deliveries / month</td>
                    <td className="p-4 sm:p-5">4 Deliveries / month</td>
                  </tr>
                  <tr>
                    <td className="p-4 sm:p-5 font-bold text-brand-textDark">Total Monthly Harvest Quantity</td>
                    <td className="p-4 sm:p-5 font-extrabold text-brand-primary bg-brand-primary/5 border-x border-brand-primary/15">800g Total (600g + 200g FREE)</td>
                    <td className="p-4 sm:p-5">400g Total / month</td>
                    <td className="p-4 sm:p-5">400g Total / month</td>
                    <td className="p-4 sm:p-5">200g - 400g Total / month</td>
                  </tr>
                  <tr>
                    <td className="p-4 sm:p-5 font-bold text-brand-textDark">Effective Cost Per 100g Delivery</td>
                    <td className="p-4 sm:p-5 font-extrabold text-brand-primary bg-brand-primary/5 border-x border-brand-primary/15">₹124.88 / 100g (with FREE bonus)</td>
                    <td className="p-4 sm:p-5">₹249.75 / 100g pack</td>
                    <td className="p-4 sm:p-5">₹249.75 / 100g pack</td>
                    <td className="p-4 sm:p-5">₹249.75 - ₹300 / pack</td>
                  </tr>
                  <tr>
                    <td className="p-4 sm:p-5 font-bold text-brand-textDark">Delivery Frequency</td>
                    <td className="p-4 sm:p-5 font-bold text-brand-primary bg-brand-primary/5 border-x border-brand-primary/15">2 Deliveries / Week (Tues & Fri)</td>
                    <td className="p-4 sm:p-5">1 Delivery / Week</td>
                    <td className="p-4 sm:p-5">1 Delivery / Week</td>
                    <td className="p-4 sm:p-5">Weekly / On-demand</td>
                  </tr>
                  <tr>
                    <td className="p-4 sm:p-5 font-bold text-brand-textDark">Harvest to Doorstep Speed</td>
                    <td className="p-4 sm:p-5 font-bold text-brand-primary bg-brand-primary/5 border-x border-brand-primary/15">2 - 4 Hours (Hyperlocal)</td>
                    <td className="p-4 sm:p-5">8 - 18 Hours (City transit)</td>
                    <td className="p-4 sm:p-5">12 - 24 Hours (Inter-city courier)</td>
                    <td className="p-4 sm:p-5">24 - 48 Hours (Cold store)</td>
                  </tr>
                  <tr>
                    <td className="p-4 sm:p-5 font-bold text-brand-textDark">Home Delivery Fee</td>
                    <td className="p-4 sm:p-5 font-bold text-brand-primary bg-brand-primary/5 border-x border-brand-primary/15">FREE Doorstep Delivery</td>
                    <td className="p-4 sm:p-5">Extra delivery charges per order</td>
                    <td className="p-4 sm:p-5">₹50 - ₹100 courier charge</td>
                    <td className="p-4 sm:p-5">Separate shipping fee</td>
                  </tr>
                  <tr>
                    <td className="p-4 sm:p-5 font-bold text-brand-textDark">Growing Medium & Safety</td>
                    <td className="p-4 sm:p-5 font-bold text-brand-primary bg-brand-primary/5 border-x border-brand-primary/15">Sterilized Organic Cocopeat</td>
                    <td className="p-4 sm:p-5">Soil / Mixed media</td>
                    <td className="p-4 sm:p-5">Soil / Standard cocopeat</td>
                    <td className="p-4 sm:p-5">Outdoor field soil</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Subscription details footer warning */}
        <div className="mt-16 p-6 max-w-xl mx-auto bg-amber-50 rounded-2xl border border-amber-200/50 flex gap-3 text-xs text-amber-800 leading-relaxed">
          <ShieldAlert className="w-5 h-5 shrink-0 text-amber-600 mt-0.5" />
          <p>
            <strong>Note for new subscribers:</strong> Due to our strict pesticide-free cultivation cycles, seed growth takes 7 to 10 days. Your first subscription delivery will commence exactly 8 days from the day of your subscription reservation.
          </p>
        </div>

      </div>
    </div>
  );
}
