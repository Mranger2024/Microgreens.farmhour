import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";

import { cookies } from "next/headers";

export async function GET() {
  const isMock = cookies().get("mock_session")?.value === "true" && process.env.NODE_ENV === "development";

  if (isMock) {
    return NextResponse.json([
      {
        id: "prod-1",
        name: "Broccoli Microgreens",
        slug: "broccoli-microgreens",
        description: "Crispy and fresh broccoli microgreens",
        price_inr: 149,
        size_label: "50g",
        image_url: "/images/broccoli.jpg",
        tag: "best-seller",
        stock_grams: 2500,
        is_active: true
      },
      {
        id: "prod-2",
        name: "Radish Microgreens",
        slug: "radish-microgreens",
        description: "Zesty and nutritious radish microgreens",
        price_inr: 129,
        size_label: "50g",
        image_url: "/images/radish.jpg",
        tag: "popular",
        stock_grams: 1800,
        is_active: true
      }
    ]);
  }

  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .single();

  if (!profile || (profile as any).role !== "admin") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const adminSupabase = createAdminClient();
  const { data: products, error } = await adminSupabase
    .from("products")
    .select("*")
    .order("sort_order", { ascending: true });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json(products);
}

export async function POST(request: Request) {
  const isMock = cookies().get("mock_session")?.value === "true" && process.env.NODE_ENV === "development";

  if (isMock) {
    const body = await request.json();
    return NextResponse.json({ id: "mock-new-id", ...body });
  }

  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .single();

  if (!profile || (profile as any).role !== "admin") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  try {
    const body = await request.json();
    const { name, slug, description, price_inr, size_label, image_url, tag, stock_grams, is_active } = body;

    const adminSupabase = createAdminClient();
    const { data: product, error } = await adminSupabase
      .from("products")
      .insert({
        name,
        slug,
        description,
        price_inr,
        size_label,
        image_url,
        tag,
        stock_grams: stock_grams || 0,
        is_active: is_active !== undefined ? is_active : true,
      } as any)
      .select("*")
      .single();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json(product);
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 400 });
  }
}

export async function PATCH(request: Request) {
  const isMock = cookies().get("mock_session")?.value === "true" && process.env.NODE_ENV === "development";

  if (isMock) {
    const body = await request.json();
    return NextResponse.json({ success: true, ...body });
  }

  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .single();

  if (!profile || (profile as any).role !== "admin") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  try {
    const body = await request.json();
    const { id, name, slug, description, price_inr, size_label, image_url, tag, stock_grams, is_active } = body;

    const updateData: any = {};
    if (name) updateData.name = name;
    if (slug) updateData.slug = slug;
    if (description !== undefined) updateData.description = description;
    if (price_inr) updateData.price_inr = price_inr;
    if (size_label) updateData.size_label = size_label;
    if (image_url !== undefined) updateData.image_url = image_url;
    if (tag !== undefined) updateData.tag = tag;
    if (stock_grams !== undefined) updateData.stock_grams = stock_grams;
    if (is_active !== undefined) updateData.is_active = is_active;

    const adminSupabase = createAdminClient();
    const { data: product, error } = await adminSupabase
      .from("products")
      .update(updateData)
      .eq("id", id)
      .select("*")
      .single();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json(product);
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 400 });
  }
}
