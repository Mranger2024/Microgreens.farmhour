import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";

const SEED_PRODUCTS = [
  {
    slug: "broccoli-pack",
    name: "Broccoli Microgreens",
    price_inr: 14900,
    size_label: "50g",
    description: "Packed with Sulforaphane, essential vitamins (A, C, K), and minerals. Mild cabbage flavor.",
    image_url: "https://images.unsplash.com/photo-1459162314928-9fe3e6c6fc43?q=80&w=600&auto=format&fit=crop",
    tag: "Top Nutrient",
    stock_grams: 5000,
    sort_order: 1,
  },
  {
    slug: "radish-pack",
    name: "Radish Microgreens",
    price_inr: 12900,
    size_label: "50g",
    description: "Crisp, spicy, and peppery. Packed with Vitamin E, digestive enzymes, and copper.",
    image_url: "https://images.unsplash.com/photo-1633133451255-5e7b18ba768a?q=80&w=600&auto=format&fit=crop",
    tag: "Spicy Punch",
    stock_grams: 5000,
    sort_order: 2,
  },
  {
    slug: "sunflower-pack",
    name: "Sunflower Microgreens",
    price_inr: 14900,
    size_label: "50g",
    description: "Nutty, crunchy, and rich in complete protein, Vitamin D, and zinc. Great snack.",
    image_url: "https://images.unsplash.com/photo-1593850685398-e79bab596d1d?q=80&w=600&auto=format&fit=crop",
    tag: "Super Crunchy",
    stock_grams: 5000,
    sort_order: 3,
  },
  {
    slug: "pea-shoots",
    name: "Pea Shoots",
    price_inr: 14900,
    size_label: "50g",
    description: "Sweet, fibrous, and highly crunchy. Rich in Vitamin C, iron, and folic acid.",
    image_url: "https://images.unsplash.com/photo-1647613233075-e0d5546b0f22?q=80&w=600&auto=format&fit=crop",
    tag: "Kids' Favorite",
    stock_grams: 5000,
    sort_order: 4,
  },
  {
    slug: "mustard-pack",
    name: "Mustard Microgreens",
    price_inr: 11900,
    size_label: "50g",
    description: "Spicy, wasabi-like flavor. Rich in vitamins and natural anti-inflammatory compounds.",
    image_url: "https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?q=80&w=600&auto=format&fit=crop",
    tag: null,
    stock_grams: 5000,
    sort_order: 5,
  },
  {
    slug: "signature-mix",
    name: "FarmHour Signature Mix",
    price_inr: 24900,
    size_label: "100g",
    description: "A premium blend of Broccoli, Radish, Sunflower, and Mustard microgreens for a balanced nutrient profile.",
    image_url: "https://images.unsplash.com/photo-1540420773420-3366772f4999?q=80&w=600&auto=format&fit=crop",
    tag: "Premium Blend",
    stock_grams: 3000,
    sort_order: 6,
  },
];

export async function GET() {
  const supabase = createClient();
  
  // Fetch active products
  let { data: products, error } = await supabase
    .from("products")
    .select("*")
    .eq("is_active", true)
    .order("sort_order", { ascending: true });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  // Auto-seed if the products table is empty
  if (!products || products.length === 0) {
    const adminSupabase = createAdminClient();
    const { data: seeded, error: seedError } = await (adminSupabase
      .from("products")
      .insert(SEED_PRODUCTS as any)
      .select("*") as any);
      
    if (seedError) {
      console.error("Auto-seeding products failed:", seedError);
    } else if (seeded) {
      products = seeded;
    }
  }

  return NextResponse.json(products);
}
