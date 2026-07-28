"use client";

import React, { useState, useMemo } from "react";
import { Search, BookOpen, Clock, Tag, ArrowRight, X } from "lucide-react";

interface BlogPost {
  slug: string;
  title: string;
  category: "Health" | "Fitness" | "Diabetes" | "Recipes" | "Local";
  readTime: string;
  date: string;
  excerpt: string;
  content: string[];
  image: string;
  tags: string[];
}

const blogsData: BlogPost[] = [
  {
    slug: "benefits-of-broccoli-microgreens",
    title: "The Incredible Health Benefits of Broccoli Microgreens",
    category: "Health",
    readTime: "4 min read",
    date: "June 12, 2026",
    excerpt: "Discover why broccoli seedlings contain up to 100 times more sulforaphane than mature broccoli, and how it protects your cells.",
    tags: ["Antioxidants", "Broccoli", "Sulforaphane"],
    image: "https://images.unsplash.com/photo-1459162314928-9fe3e6c6fc43?q=80&w=600&auto=format&fit=crop",
    content: [
      "Broccoli microgreens are widely considered the gold standard of health-tech functional foods. Multiple studies conducted by Johns Hopkins University show that broccoli shoots harvested at 10 days contain 10 to 100 times higher concentrations of glucoraphanin (the compound that converts to sulforaphane) than mature broccoli heads.",
      "Sulforaphane is a powerful sulfur-rich compound that activates the body's Nrf2 pathway. This pathway is responsible for turning on genes that protect cells against oxidative damage, neutralise biological pollutants, and reduce chronic inflammation throughout the system.",
      "Additionally, broccoli microgreens are loaded with vitamins A, C, and K, as well as minerals like iron, calcium, and magnesium. Incorporating just 15-20 grams of these fresh greens into your daily salads or sandwiches provides the equivalent nutrition of eating an entire head of mature broccoli, without the digestive bloating.",
      "At FarmHour, we grow our broccoli microgreens under strictly controlled LED light structures to maximise their active chlorophyll and sulforaphane contents before clipping them on the morning of delivery to Nellore & Kavali households."
    ]
  },
  {
    slug: "microgreens-for-weight-loss",
    title: "Microgreens for Weight Loss: Nutrient Density Explained",
    category: "Fitness",
    readTime: "5 min read",
    date: "June 08, 2026",
    excerpt: "How adding high-nutrient, low-calorie microgreens to your plate can curve cravings and boost metabolic efficiency.",
    tags: ["Weight Loss", "Metabolism", "Nutrition"],
    image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?q=80&w=600&auto=format&fit=crop",
    content: [
      "When embarking on a weight loss journey, the primary hurdle isn't calorie reduction—it is nutrient starvation. When you consume calorie-dense, low-nutrient foods, your body signals hunger shortly after eating because it hasn't received the essential vitamins and minerals it requires for basic cellular functions.",
      "Microgreens are the ultimate cheat code for calorie-restricted diets. They provide extreme nutrient density: massive doses of vitamins A, C, E, and key minerals, with virtually zero carbohydrates or fat. By topping your meals with sunflower microgreens or pea shoots, you supply your body with the metabolic building blocks it needs, effectively satisfying nutritional hunger.",
      "Furthermore, microgreens are rich in dietary fiber and live digestive enzymes. Fiber expands in the stomach, promoting satiety and delaying the release of ghrelin (the hunger hormone). The high concentration of zinc and magnesium in sunflower shoots also helps regulate thyroid hormone conversion, boosting baseline metabolism.",
      "Try adding a handful of crunchy pea shoots to your omelet or replacing croutons in your soup with fresh microgreens to experience sustained energy and fewer late-day sugar cravings."
    ]
  },
  {
    slug: "can-microgreens-help-blood-sugar",
    title: "Can Microgreens Help Manage Blood Sugar & Diabetes?",
    category: "Diabetes",
    readTime: "6 min read",
    date: "May 28, 2026",
    excerpt: "Research shows compounds in radish and broccoli microgreens improve insulin sensitivity. Read the local guidelines for Nellore.",
    tags: ["Diabetes", "Insulin Resistance", "Blood Sugar"],
    image: "https://images.unsplash.com/photo-1633133451255-5e7b18ba768a?q=80&w=600&auto=format&fit=crop",
    content: [
      "Type 2 diabetes is a growing health concern in Andhra Pradesh, driven by insulin resistance, high carbohydrate diets, and physical inactivity. Medical researchers are searching for dietary interventions that can help lower postprandial glucose levels naturally.",
      "Radish and broccoli microgreens have emerged as powerful supportive foods for diabetic management. Radish microgreens contain high levels of bioactive alkaloids and antioxidants that improve glucose uptake in insulin-resistant tissues. They have a very low glycemic index, meaning they cause no spikes in blood sugar.",
      "A clinical study published in the Journal of Nutritional Biochemistry found that broccoli microgreen powder significantly reduced insulin resistance in type 2 diabetic patients over a 4-week period. The active sulforaphane reduces glucose production in liver cells, serving as a natural therapeutic partner alongside regular medical prescriptions.",
      "For families in Nellore and Kavali seeking fresh local options, consuming 20-30g of fresh radish and broccoli mix daily with breakfast offers a clean, pesticide-free method to support systemic insulin sensitivity and reduce daily glycemic load."
    ]
  },
  {
    slug: "smoothies-using-microgreens",
    title: "5 Delicious Smoothies Using Fresh Microgreens",
    category: "Recipes",
    readTime: "3 min read",
    date: "May 15, 2026",
    excerpt: "Boost your morning routine with these 5 quick green smoothie recipes featuring sweet pea shoots and sunflower greens.",
    tags: ["Smoothies", "Recipes", "Healthy Breakfast"],
    image: "https://images.unsplash.com/photo-1647613233075-e0d5546b0f22?q=80&w=600&auto=format&fit=crop",
    content: [
      "Getting children and busy adults to eat fresh greens can be difficult. Smoothies are a quick, tasty way to blend extreme amounts of microgreen nutrition into a single drink. Here are five easy recipes using FarmHour fresh packs:",
      "1. The Sweet Green Energizer: Blend 30g of Pea Shoots, 1 ripe banana, 1/2 cup chopped mango, and 1 cup tender coconut water. The sweet pea shoots blend perfectly with mango for a refreshing, protein-packed breakfast.",
      "2. The Berry Antioxidant Blast: Blend 20g of Broccoli Microgreens, 1/2 cup strawberries, 1/2 cup curd (yogurt), and 1 tablespoon honey. The sour sweetness of berries completely covers the mild cabbage flavor of broccoli greens.",
      "3. The Nutty Powerhouse: Blend 30g of Sunflower Microgreens, 1 tablespoon peanut butter, 1 glass almond milk, and 2 dates for natural sweetness. This provides high levels of complete proteins, healthy fats, and zinc.",
      "4. The Citrus Detox: Blend 20g of Radish Microgreens (adds a tiny kick), 1 slice fresh pineapple, 1/2 cucumber, and juice of half a lime. Excellent for flushing out toxins and improving gut flora.",
      "5. The FarmHour Signature Green: Blend 40g of Signature Mix, 1 green apple, 1/2 banana, and a pinch of ginger. Clean, anti-inflammatory, and highly energizing!"
    ]
  },
  {
    slug: "fresh-microgreens-in-nellore",
    title: "Fresh Microgreens in Nellore: The Urban Farm Revolution",
    category: "Local",
    readTime: "4 min read",
    date: "April 30, 2026",
    excerpt: "How FarmHour established AP's most advanced indoor soil-free farm to serve Nellore and Kavali households.",
    tags: ["Nellore", "Kavali", "Urban Agriculture"],
    image: "https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?q=80&w=600&auto=format&fit=crop",
    content: [
      "Traditional agriculture in Nellore district relies heavily on open-air fields subject to changing weather, pests, and high chemical runoffs. For crops like microgreens, which are eaten raw and require extreme cleanliness, traditional field cultivation is highly risky due to pathogens and soil impurities.",
      "FarmHour introduced the urban indoor vertical farming revolution to Nellore and Kavali. Inside our climate-controlled urban grow facility, we monitor every environmental variable: temperature, relative humidity, airflow, and specific light wavelengths.",
      "By eliminating soil and growing on sanitized organic coco-coir matrices irrigated with RO water, we prevent insect infestations naturally. This means we grow 100% pesticide-free, guaranteeing that the microgreens you eat raw are cleaner than any market vegetable.",
      "By placing our farm hubs directly in Nellore and Kavali, we bypass the long shipping networks. When you subscribe, your greens are harvested at 6:00 AM and reach your table by 10:00 AM, preserving the fragile enzymes and vitamins that make microgreens true superfoods."
    ]
  }
];

export default function BlogsPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [readingBlog, setReadingBlog] = useState<BlogPost | null>(null);

  const categories = ["All", "Health", "Fitness", "Diabetes", "Recipes", "Local"];

  const filteredBlogs = useMemo(() => {
    return blogsData.filter((blog) => {
      const matchesCategory = selectedCategory === "All" || blog.category === selectedCategory;
      const matchesSearch =
        blog.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        blog.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
        blog.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const articleSchema = readingBlog
    ? {
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        "headline": readingBlog.title,
        "image": readingBlog.image,
        "datePublished": readingBlog.date,
        "author": {
          "@type": "Organization",
          "name": "FarmHour Microgreens"
        },
        "publisher": {
          "@type": "Organization",
          "name": "FarmHour Microgreens",
          "logo": {
            "@type": "ImageObject",
            "url": "https://microgreens.farmhour.in/logo.png"
          }
        },
        "description": readingBlog.excerpt
      }
    : null;

  return (
    <div className="py-12 md:py-20 bg-brand-bg min-h-screen">
      {articleSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
        />
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-bold text-brand-secondary uppercase tracking-widest bg-brand-secondaryLight/30 px-3 py-1 rounded-full">
            Wellness Articles
          </span>
          <h1 className="font-heading text-4xl sm:text-5xl font-extrabold text-brand-textDark">
            FarmHour Wellness Blog
          </h1>
          <p className="text-sm text-brand-textLight">
            Scientific guides, nutritional facts, healthy recipes, and local farm news to help you maintain a clean lifestyle.
          </p>
        </div>

        {/* Search & Category Filter Controls */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12 bg-white p-5 rounded-3xl border border-slate-100 shadow-sm">
          {/* Categories */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all duration-200 ${
                  selectedCategory === cat
                    ? "bg-brand-primary text-white shadow-sm"
                    : "bg-slate-50 text-brand-textDark hover:bg-slate-100"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search bar */}
          <div className="relative max-w-xs w-full">
            <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
              <Search className="w-4 h-4" />
            </span>
            <input
              type="text"
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 focus-ring text-xs bg-slate-50"
              placeholder="Search blogs or tags..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        {/* Blog Post List */}
        {filteredBlogs.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-3xl border border-slate-100">
            <BookOpen className="w-12 h-12 text-slate-300 mx-auto mb-4 stroke-[1.5]" />
            <h3 className="font-heading text-lg font-bold text-brand-textDark">No articles found</h3>
            <p className="text-xs text-brand-textLight mt-1">Try tweaking your search keywords or category filters.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredBlogs.map((blog) => (
              <div
                key={blog.slug}
                className="group bg-white rounded-3xl border border-slate-100 p-5 hover-card flex flex-col justify-between h-full cursor-pointer"
                onClick={() => setReadingBlog(blog)}
              >
                <div>
                  {/* Blog Image */}
                  <div className="relative w-full h-44 rounded-2xl overflow-hidden bg-slate-100 mb-5 border border-slate-50">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={blog.image} alt={blog.title} className="w-full h-full object-cover" />
                    <span className="absolute bottom-3 left-3 text-[10px] font-extrabold uppercase bg-white text-brand-primary px-3 py-1 rounded-full shadow-sm">
                      {blog.category}
                    </span>
                  </div>

                  <div className="flex items-center gap-4 text-[10px] font-bold text-brand-textLight mb-2.5">
                    <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {blog.readTime}</span>
                    <span>•</span>
                    <span>{blog.date}</span>
                  </div>

                  <h3 className="font-heading text-base font-extrabold text-brand-textDark group-hover:text-brand-primary transition-colors line-clamp-2 leading-snug mb-3">
                    {blog.title}
                  </h3>
                  <p className="text-xs text-brand-textLight line-clamp-2 leading-relaxed mb-4">
                    {blog.excerpt}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-50 flex items-center justify-between">
                  {/* Tags */}
                  <div className="flex gap-1.5 flex-wrap">
                    {blog.tags.slice(0, 2).map((t, idx) => (
                      <span key={idx} className="text-[9px] font-semibold text-slate-500 bg-slate-100 px-2 py-0.5 rounded">
                        #{t}
                      </span>
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1 text-[10px] font-extrabold text-brand-primary group-hover:gap-1.5 transition-all">
                    Read Article <ArrowRight className="w-3 h-3" />
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>

      {/* Article Detail Slide-Over / Modal */}
      {readingBlog && (
        <div className="fixed inset-0 z-50 overflow-hidden flex items-center justify-center p-4">
          {/* Overlay */}
          <div
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity"
            onClick={() => setReadingBlog(null)}
          ></div>

          {/* Modal Container */}
          <div className="bg-white w-full max-w-2xl rounded-3xl shadow-2xl relative overflow-hidden max-h-[85vh] flex flex-col z-10 border border-slate-100">
            {/* Close button */}
            <button
              onClick={() => setReadingBlog(null)}
              className="absolute top-4 right-4 z-20 p-2 rounded-full bg-slate-900/60 text-white hover:bg-slate-900 hover:scale-105 transition-all"
              aria-label="Close Article"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Header Image */}
            <div className="relative w-full h-56 md:h-64 shrink-0 bg-slate-100">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={readingBlog.image} alt={readingBlog.title} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              <div className="absolute bottom-6 left-6 right-6 text-white text-left">
                <span className="inline-block text-[9px] font-extrabold uppercase bg-brand-primary text-white px-2.5 py-0.5 rounded-full mb-2.5">
                  {readingBlog.category}
                </span>
                <h2 className="font-heading text-lg sm:text-2xl font-bold leading-tight">
                  {readingBlog.title}
                </h2>
              </div>
            </div>

            {/* Content Body */}
            <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-5">
              <div className="flex items-center gap-4 text-[10px] font-bold text-brand-textLight border-b border-slate-100 pb-4">
                <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {readingBlog.readTime}</span>
                <span>•</span>
                <span>Published: {readingBlog.date}</span>
                <span>•</span>
                <span className="text-brand-primary">By FarmHour Growers</span>
              </div>

              {readingBlog.content.map((paragraph, index) => (
                <p key={index} className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                  {paragraph}
                </p>
              ))}

              <div className="pt-6 border-t border-slate-100 flex gap-2 flex-wrap items-center">
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mr-1">Tags:</span>
                {readingBlog.tags.map((t, idx) => (
                  <span key={idx} className="text-[9px] font-bold text-brand-primary bg-brand-secondaryLight/30 px-3 py-1 rounded-full">
                    #{t}
                  </span>
                ))}
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="p-4 bg-brand-bg border-t border-slate-100 flex items-center justify-between shrink-0">
              <span className="text-[10px] font-bold text-brand-textLight">Ready to eat healthy?</span>
              <a
                href="/shop"
                onClick={() => setReadingBlog(null)}
                className="px-5 py-2 bg-brand-primary hover:bg-brand-primaryDark text-white text-xs font-extrabold rounded-full"
              >
                Shop Fresh Packs
              </a>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
