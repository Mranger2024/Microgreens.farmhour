import React from "react";
import type { Metadata } from "next";
import ProductCard, { Product } from "@/components/ProductCard";
import { TrustBadge } from "@/components/TrustBadge";
import { Sparkles, ShoppingBag, Sprout } from "lucide-react";

export const metadata: Metadata = {
  title: "Shop Fresh Microgreens Packs | FarmHour Nellore & Kavali",
  description: "Browse our fresh, soil-free hydroponic microgreens harvested same day. Broccoli, Radish, Sunflower, Pea Shoots, Mustard, and Signature Mix. Delivery across Nellore & Kavali.",
  keywords: "Buy microgreens Nellore, buy microgreens Kavali, broccoli microgreens Nellore, pea shoots Nellore, organic salad greens",
  alternates: {
    canonical: "https://microgreens.farmhour.in/shop",
  },
};

const allProducts: Product[] = [
  {
    id: "broccoli-pack",
    name: "Broccoli Microgreens",
    price: 149,
    size: "50g",
    description: "Packed with Sulforaphane, essential vitamins (A, C, K), and minerals. Mild cabbage flavor.",
    image: "https://images.unsplash.com/photo-1459162314928-9fe3e6c6fc43?q=80&w=600&auto=format&fit=crop",
    tag: "Top Nutrient",
  },
  {
    id: "radish-pack",
    name: "Radish Microgreens",
    price: 129,
    size: "50g",
    description: "Crisp, spicy, and peppery. Packed with Vitamin E, digestive enzymes, and copper.",
    image: "https://images.unsplash.com/photo-1633133451255-5e7b18ba768a?q=80&w=600&auto=format&fit=crop",
    tag: "Spicy Punch",
  },
  {
    id: "sunflower-pack",
    name: "Sunflower Microgreens",
    price: 149,
    size: "50g",
    description: "Nutty, crunchy, and rich in complete protein, Vitamin D, and zinc. Great snack.",
    image: "https://images.unsplash.com/photo-1593850685398-e79bab596d1d?q=80&w=600&auto=format&fit=crop",
    tag: "Super Crunchy",
  },
  {
    id: "pea-shoots",
    name: "Pea Shoots",
    price: 149,
    size: "50g",
    description: "Sweet, fibrous, and highly crunchy. Rich in Vitamin C, iron, and folic acid.",
    image: "https://images.unsplash.com/photo-1647613233075-e0d5546b0f22?q=80&w=600&auto=format&fit=crop",
    tag: "Kids' Favorite",
  },
  {
    id: "mustard-pack",
    name: "Mustard Microgreens",
    price: 119,
    size: "50g",
    description: "Spicy, wasabi-like flavor. Rich in vitamins and natural anti-inflammatory compounds.",
    image: "https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?q=80&w=600&auto=format&fit=crop",
  },
  {
    id: "signature-mix",
    name: "FarmHour Signature Mix",
    price: 249,
    size: "100g",
    description: "A premium blend of Broccoli, Radish, Sunflower, and Mustard microgreens for a balanced nutrient profile.",
    image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?q=80&w=600&auto=format&fit=crop",
    tag: "Premium Blend",
  },
];

export default function ShopPage() {
  const shopSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "name": "FarmHour Microgreen Packs",
    "description": "Fresh hydroponic microgreen packs available for delivery in Nellore & Kavali.",
    "url": "https://microgreens.farmhour.in/shop",
    "numberOfItems": allProducts.length,
    "itemListElement": allProducts.map((p, idx) => ({
      "@type": "ListItem",
      "position": idx + 1,
      "item": {
        "@type": "Product",
        "name": p.name,
        "description": p.description,
        "image": p.image,
        "offers": {
          "@type": "Offer",
          "price": p.price,
          "priceCurrency": "INR",
          "availability": "https://schema.org/InStock",
          "url": "https://microgreens.farmhour.in/shop"
        }
      }
    }))
  };

  return (
    <div className="py-12 md:py-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(shopSchema) }}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header section */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="flex justify-center">
            <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-brand-primary/10 border border-brand-primary/15 text-xs font-bold text-brand-primary">
              <ShoppingBag className="w-3.5 h-3.5" /> 100% Fresh Harvest
            </span>
          </div>
          <h1 className="font-heading text-4xl sm:text-5xl font-extrabold text-brand-textDark">
            Shop Organic Microgreen Packs
          </h1>
          <p className="text-sm text-brand-textLight">
            Fresh microgreens are grown under clean environment, harvested fresh, and delivered directly within hours in <strong className="text-brand-textDark font-semibold">Nellore & Kavali</strong>.
          </p>
        </div>

        {/* Trust elements on Shop */}
        <div className="bg-white p-6 md:p-8 rounded-[2rem] border border-slate-100 shadow-sm mb-16">
          <h3 className="font-heading text-center text-sm font-extrabold text-brand-textDark mb-6 uppercase tracking-wider">
            Our Quality Standards
          </h3>
          <TrustBadge />
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6 lg:gap-8">
          {allProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* Bottom Banner */}
        <div className="mt-20 p-8 md:p-12 bg-brand-secondaryLight/25 rounded-[2.5rem] border border-brand-secondary/15 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <div className="flex items-center gap-2 justify-center md:justify-start">
              <Sprout className="w-5 h-5 text-brand-primary" />
              <h3 className="font-heading text-lg font-extrabold text-brand-textDark">
                Want a Regular Nutrient Supply?
              </h3>
            </div>
            <p className="text-xs text-brand-textLight max-w-md">
              Save money and avoid regular ordering hassles with our subscription packages starting from ₹999/month.
            </p>
          </div>
          <a
            href="/subscriptions"
            className="px-6 py-3.5 bg-brand-primary hover:bg-brand-primaryDark text-white text-xs font-extrabold rounded-full shadow-md transition-all"
          >
            Explore Subscriptions
          </a>
        </div>

      </div>
    </div>
  );
}
