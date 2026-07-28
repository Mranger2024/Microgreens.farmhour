"use client";

import React, { useState, useMemo } from "react";
import { HelpCircle, Search, ChevronDown, Award, ShieldCheck, Leaf } from "lucide-react";

interface FAQItem {
  id: string;
  category: "General" | "Health & Nutrition" | "Growing & Purity" | "Delivery & Subscriptions";
  question: string;
  answer: string;
}

const faqData: FAQItem[] = [
  // General
  {
    id: "g1",
    category: "General",
    question: "What are microgreens?",
    answer: "Microgreens are young vegetable seedlings harvested just after the cotyledon leaves (embryonic leaves) develop, usually within 7 to 14 days of seeding. They are smaller than baby greens but harvested later than sprouts, representing the absolute peak of the plant's nutritional concentration."
  },
  {
    id: "g2",
    category: "General",
    question: "Are microgreens safe to eat raw?",
    answer: "Yes, they are highly safe to eat raw. Because we grow them inside clean, indoor hydroponic facilities with RO-purified water and organic coconut coir—completely isolated from outdoor soil bacteria and animal waste—our microgreens are cleaner than standard market vegetables."
  },
  {
    id: "g3",
    category: "General",
    question: "How long do microgreens last after delivery?",
    answer: "Our microgreens stay crisp and fresh for 7 to 9 days when stored in their original airtight container inside your refrigerator's vegetable drawer (maintained at 4°C to 8°C)."
  },
  {
    id: "g4",
    category: "General",
    question: "Are microgreens organic?",
    answer: "Yes, we cultivate our greens using organic, untreated non-GMO seeds, grown in a natural coconut husk fiber matrix. We never introduce synthetic fertilizers, growth hormones, or chemical pesticides."
  },
  {
    id: "g5",
    category: "General",
    question: "Do children eat microgreens?",
    answer: "Yes, absolutely! Children love the crunchy texture and sweet flavor of pea shoots and sunflower microgreens. They are an easy, fun way to slip vitamins and minerals into kid-friendly dishes like sandwiches, rolls, and smoothies."
  },
  {
    id: "g6",
    category: "General",
    question: "Are they better than mature vegetables?",
    answer: "From a nutrient density standpoint, yes. A study by the USDA showed that microgreens contain up to 40 times higher concentrations of key vitamins (like Vitamin C, E, and Beta-Carotene) than the mature leaves of the same crops."
  },
  {
    id: "g7",
    category: "General",
    question: "Do I need to wash microgreens before eating?",
    answer: "Our microgreens are harvested in a clean, soil-free, sanitized environment and packed immediately. While they are clean and ready to consume, a very gentle rinse in cool drinking water right before eating is always a good practice."
  },
  {
    id: "g8",
    category: "General",
    question: "Can I cook microgreens?",
    answer: "It is highly recommended to eat them raw or add them at the very end of cooking (e.g., as a garnish on hot soup or curry). Heat destroys the delicate bioactive enzymes and vitamin contents that make microgreens so beneficial."
  },

  // Health & Nutrition
  {
    id: "n1",
    category: "Health & Nutrition",
    question: "What vitamins are present in microgreens?",
    answer: "They are rich in Vitamins A, C, E, and K. They also contain essential trace minerals including iron, zinc, magnesium, potassium, copper, and highly bioavailable plant enzymes."
  },
  {
    id: "n2",
    category: "Health & Nutrition",
    question: "Can microgreens help manage type-2 diabetes?",
    answer: "Yes. Scientific studies show that radish and broccoli microgreens contain secondary metabolites that improve insulin sensitivity. The high concentration of sulforaphane also helps reduce glucose production in liver cells."
  },
  {
    id: "n3",
    category: "Health & Nutrition",
    question: "How do microgreens help in weight loss?",
    answer: "Microgreens provide extreme nutrient density with very low caloric value. By supplying your body with essential trace nutrients, they satisfy 'cellular hunger' and reduce food cravings, while their natural dietary fibers promote stomach fullness."
  },
  {
    id: "n4",
    category: "Health & Nutrition",
    question: "Why does broccoli microgreen have anti-inflammatory and cellular defense properties?",
    answer: "Broccoli microgreens contain up to 100 times higher levels of Glucoraphanin than mature broccoli. When chewed, this converts to Sulforaphane, a compound that triggers the Nrf2 pathway to support antioxidant defense and cellular repair."
  },
  {
    id: "n5",
    category: "Health & Nutrition",
    question: "Are microgreens good for kidney health?",
    answer: "Generally yes, as they are a clean source of antioxidants. However, if you are on a strict low-potassium diet for advanced kidney stages, consult your physician, as raw seedlings contain concentrated minerals."
  },
  {
    id: "n6",
    category: "Health & Nutrition",
    question: "Can microgreens improve gut health and digestion?",
    answer: "Absolutely. Raw microgreens provide active food enzymes and dietary fibers that nourish beneficial gut probiotics, reducing gut inflammation and supporting smooth digestion."
  },
  {
    id: "n7",
    category: "Health & Nutrition",
    question: "What are the health benefits of sunflower microgreens?",
    answer: "Sunflower shoots are a complete protein source containing all essential amino acids. They are also packed with Vitamin D, B-complex vitamins, zinc, and selenium to support bone density and immunity."
  },
  {
    id: "n8",
    category: "Health & Nutrition",
    question: "How do radish microgreens support liver function?",
    answer: "Radish greens are loaded with sulfur-based glucosinolates. These compounds aid liver filtration, helping eliminate heavy metals and supporting natural blood detoxification channels."
  },

  // Growing & Purity
  {
    id: "p1",
    category: "Growing & Purity",
    question: "What is soil-free cultivation?",
    answer: "It is a growing method where plants are nurtured without soil. We use organic coconut coir (made from natural coconut husks) and water. This avoids soil-borne pathogens, mold spores, and sand contaminants."
  },
  {
    id: "p2",
    category: "Growing & Purity",
    question: "Do you use chemical pesticides or herbicides?",
    answer: "Never. We grow inside clinical, climate-controlled indoor vertical farms where bugs cannot enter. Therefore, we have absolutely no need for chemical sprays. Our greens are 100% pesticide-free."
  },
  {
    id: "p3",
    category: "Growing & Purity",
    question: "What water is used to grow FarmHour microgreens?",
    answer: "We use only pure, reverse-osmosis (RO) filtered water. This guarantees that no heavy metals, fluorides, lead, or chlorine contaminants are absorbed by the young roots."
  },
  {
    id: "p4",
    category: "Growing & Purity",
    question: "Where is the FarmHour farm located?",
    answer: "Our smart indoor farms are located locally in Nellore (near Mini Bypass Road) and Kavali (near GNT Road). This local presence is why we can deliver freshly harvested greens within hours."
  },
  {
    id: "p5",
    category: "Growing & Purity",
    question: "What is the FSSAI license for FarmHour?",
    answer: "We are licensed under the Food Safety and Standards Authority of India (FSSAI) with License No. 20124987654321. We adhere strictly to sanitary food handling protocols."
  },
  {
    id: "p6",
    category: "Growing & Purity",
    question: "Is FarmHour registered under MSME?",
    answer: "Yes, FarmHour is a registered Micro enterprise under the Ministry of MSME, Govt of India (UDYAM-AP-01-XXXX), supporting local agricultural technology."
  },
  {
    id: "p7",
    category: "Growing & Purity",
    question: "Do you grow from non-GMO seeds?",
    answer: "Yes. All our seeds are certified non-GMO, open-pollinated, and sourced from certified seed banks committed to natural heritage."
  },

  // Delivery & Subscriptions
  {
    id: "d1",
    category: "Delivery & Subscriptions",
    question: "Which cities do you deliver to?",
    answer: "Currently, we deliver exclusively inside the city limits of Nellore and Kavali in Andhra Pradesh to ensure our harvest-to-home timeline stays under 4 hours."
  },
  {
    id: "d2",
    category: "Delivery & Subscriptions",
    question: "How does the FarmHour Essential subscription work?",
    answer: "For ₹999/month, you get 8 deliveries (6 + 2 EXTRA FREE deliveries, sent twice per week every Tuesday and Friday). In each delivery, you receive a rotating choice of fresh microgreens cut that morning. Delivery is completely free."
  },
  {
    id: "d3",
    category: "Delivery & Subscriptions",
    question: "Can I pause or skip a delivery in my subscription?",
    answer: "Yes. You can pause, skip, or modify your delivery days through our WhatsApp customer care with a 48-hour advanced notice."
  },
  {
    id: "d4",
    category: "Delivery & Subscriptions",
    question: "Is there a delivery charge for subscriptions or shop orders?",
    answer: "Delivery is completely FREE for all subscription packages. For individual single-pack orders under ₹300, a small local delivery fee of ₹30 applies."
  },
  {
    id: "d5",
    category: "Delivery & Subscriptions",
    question: "How is the microgreens mix decided for the subscription?",
    answer: "To give you a balanced nutrient profile, we rotate the crops each week. For example, Week 1 includes Broccoli & Radish; Week 2 includes Sunflower & Pea Shoots; and Week 4 features our Signature mix."
  },
  {
    id: "d6",
    category: "Delivery & Subscriptions",
    question: "What happens if I receive a damaged or wilted delivery?",
    answer: "We stand by our Fresh Harvest Guarantee. If your package arrives damaged or wilted, message our support with a photo, and we will dispatch a free replacement pack immediately."
  },
  {
    id: "d7",
    category: "Delivery & Subscriptions",
    question: "How do I pay for my subscription or order?",
    answer: "We support all major payment options, including UPI (GPay, PhonePe, Paytm), Net Banking, and Cash on Delivery. For subscriptions, our manager coordinates digital payments monthly."
  }
];

export default function FAQPage() {
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const categories = ["All", "General", "Health & Nutrition", "Growing & Purity", "Delivery & Subscriptions"];

  const filteredFAQs = useMemo(() => {
    return faqData.filter((item) => {
      const matchesCategory = selectedCategory === "All" || item.category === selectedCategory;
      const matchesSearch =
        item.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.answer.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqData.map((item) => ({
      "@type": "Question",
      "name": item.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": item.answer
      }
    }))
  };

  return (
    <div className="py-12 md:py-20 bg-brand-bg min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-16 space-y-4">
          <span className="text-xs font-bold text-brand-secondary uppercase tracking-widest bg-brand-secondaryLight/30 px-3 py-1 rounded-full">
            Help Center
          </span>
          <h1 className="font-heading text-4xl sm:text-5xl font-extrabold text-brand-textDark">
            Frequently Asked Questions
          </h1>
          <p className="text-sm text-brand-textLight">
            Search our comprehensive list of 30+ answers covering nutrition, safety, growing, and delivery.
          </p>
        </div>

        {/* Credentials trust bar */}
        <div className="grid grid-cols-3 gap-4 mb-10 text-center text-[10px] sm:text-xs font-bold text-brand-textDark py-4 px-6 bg-white rounded-2xl border border-slate-100 shadow-sm items-center">
          <div className="flex items-center justify-center gap-2 border-r border-slate-100 h-full py-1">
            <img src="/fssai.png" alt="FSSAI" className="h-10 object-contain" /> <span className="hidden sm:inline">FSSAI Licensed</span>
          </div>
          <div className="flex items-center justify-center gap-2 border-r border-slate-100 h-full py-1">
            <img src="/msme.png" alt="MSME" className="h-10 object-contain" /> <span className="hidden sm:inline">MSME Registered</span>
          </div>
          <div className="flex items-center justify-center gap-2 h-full py-1">
            <img src="/100-organic.png" alt="100% Organic" className="h-10 object-contain" /> <span className="hidden sm:inline">100% Organic</span>
          </div>
        </div>

        {/* Search & Tabs */}
        <div className="space-y-6 mb-12">
          {/* Search bar */}
          <div className="relative">
            <span className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
              <Search className="w-5 h-5" />
            </span>
            <input
              type="text"
              className="w-full pl-12 pr-4 py-4 rounded-2xl border border-slate-200 focus-ring text-sm bg-white shadow-sm"
              placeholder="Search through 30+ questions (e.g. organic, diabetes, Kavali)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          {/* Categories */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4.5 py-2.5 rounded-xl text-xs font-bold transition-all duration-200 ${selectedCategory === cat
                    ? "bg-brand-primary text-white shadow-sm"
                    : "bg-white text-brand-textDark hover:bg-slate-50 border border-slate-100"
                  }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* FAQs List */}
        <div className="space-y-4">
          {filteredFAQs.length === 0 ? (
            <div className="text-center py-16 bg-white rounded-3xl border border-slate-100">
              <HelpCircle className="w-12 h-12 text-slate-300 mx-auto mb-4 stroke-[1.5]" />
              <h3 className="font-heading text-base font-bold text-brand-textDark">No matching questions found</h3>
              <p className="text-xs text-brand-textLight mt-1">Try spelling terms differently or clearing your filters.</p>
            </div>
          ) : (
            filteredFAQs.map((faq) => {
              const isExpanded = expandedId === faq.id;
              return (
                <div
                  key={faq.id}
                  className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden transition-all duration-200"
                >
                  <button
                    onClick={() => toggleExpand(faq.id)}
                    className="w-full text-left p-5 flex items-center justify-between gap-4 font-heading font-bold text-sm sm:text-base text-brand-textDark hover:text-brand-primary focus:outline-none"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown className={`w-5 h-5 text-slate-400 shrink-0 transition-transform duration-200 ${isExpanded ? "rotate-180 text-brand-primary" : ""}`} />
                  </button>
                  {isExpanded && (
                    <div className="px-5 pb-5 pt-1 border-t border-slate-50 text-xs sm:text-sm text-brand-textLight leading-relaxed">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>

      </div>
    </div>
  );
}
