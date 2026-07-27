"use client";

import React, { useEffect, useState } from "react";
import { Loader2, Plus, Edit2, Check, X, ShieldAlert } from "lucide-react";

interface Product {
  id: string;
  slug: string;
  name: string;
  description: string;
  price_inr: number; // in paise
  size_label: string;
  stock_grams: number;
  image_url: string;
  tag: string | null;
  is_active: boolean;
}

export default function AdminProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [saving, setSaving] = useState(false);

  // Form states (Add/Edit)
  const [formData, setFormData] = useState({
    name: "",
    slug: "",
    description: "",
    price: 149, // in rupees
    size_label: "50g",
    stock_grams: 5000,
    image_url: "",
    tag: "",
    is_active: true,
  });

  async function loadProducts() {
    try {
      const res = await fetch("/api/admin/products");
      if (res.ok) {
        setProducts(await res.json());
      }
    } catch (err) {
      console.error("Failed to load products:", err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadProducts();
  }, []);

  const handleEditClick = (product: Product) => {
    setEditingId(product.id);
    setFormData({
      name: product.name,
      slug: product.slug,
      description: product.description || "",
      price: product.price_inr / 100,
      size_label: product.size_label,
      stock_grams: product.stock_grams,
      image_url: product.image_url || "",
      tag: product.tag || "",
      is_active: product.is_active,
    });
  };

  const handleSave = async (id?: string) => {
    setSaving(true);
    try {
      const body = {
        id,
        name: formData.name,
        slug: formData.slug,
        description: formData.description,
        price_inr: formData.price * 100,
        size_label: formData.size_label,
        stock_grams: formData.stock_grams,
        image_url: formData.image_url,
        tag: formData.tag || null,
        is_active: formData.is_active,
      };

      const method = id ? "PATCH" : "POST";
      const res = await fetch("/api/admin/products", {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      if (res.ok) {
        setShowAddForm(false);
        setEditingId(null);
        loadProducts();
      }
    } catch (err) {
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  const handleToggleActive = async (product: Product) => {
    try {
      await fetch("/api/admin/products", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: product.id,
          is_active: !product.is_active,
        }),
      });
      loadProducts();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="font-heading text-2xl font-extrabold text-slate-800">
            Products CMS Catalog
          </h1>
          <p className="text-xs text-brand-textLight mt-1">
            Update descriptions, customize nutrient tags, modify price packages, or log restocked harvests.
          </p>
        </div>

        <button
          onClick={() => {
            setShowAddForm(true);
            setEditingId(null);
            setFormData({
              name: "",
              slug: "",
              description: "",
              price: 149,
              size_label: "50g",
              stock_grams: 5000,
              image_url: "",
              tag: "",
              is_active: true,
            });
          }}
          className="px-4 py-2.5 bg-brand-primary hover:bg-[#06180f] text-white text-xs font-heading font-extrabold uppercase tracking-wider rounded-xl transition-all shadow-md flex items-center gap-1.5 shrink-0 self-start md:self-auto"
        >
          <Plus className="w-4 h-4" /> Add Product
        </button>
      </div>

      {showAddForm && (
        <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-6 space-y-4">
          <h3 className="font-heading text-sm font-extrabold text-slate-800 uppercase tracking-wider">
            Add New Product
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <input
              type="text"
              placeholder="Product Name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="px-3.5 py-2 border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none"
            />
            <input
              type="text"
              placeholder="Slug (URL identifier)"
              value={formData.slug}
              onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
              className="px-3.5 py-2 border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none"
            />
            <input
              type="number"
              placeholder="Price (INR)"
              value={formData.price}
              onChange={(e) => setFormData({ ...formData, price: parseFloat(e.target.value) })}
              className="px-3.5 py-2 border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none"
            />
            <input
              type="text"
              placeholder="Size Label (e.g. 50g)"
              value={formData.size_label}
              onChange={(e) => setFormData({ ...formData, size_label: e.target.value })}
              className="px-3.5 py-2 border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none"
            />
            <input
              type="number"
              placeholder="Stock (grams)"
              value={formData.stock_grams}
              onChange={(e) => setFormData({ ...formData, stock_grams: parseInt(e.target.value) })}
              className="px-3.5 py-2 border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none"
            />
            <input
              type="text"
              placeholder="Nutrient Tag (e.g. Top Nutrient)"
              value={formData.tag}
              onChange={(e) => setFormData({ ...formData, tag: e.target.value })}
              className="px-3.5 py-2 border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none"
            />
            <input
              type="text"
              placeholder="Image URL"
              value={formData.image_url}
              onChange={(e) => setFormData({ ...formData, image_url: e.target.value })}
              className="px-3.5 py-2 border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none sm:col-span-3"
            />
            <textarea
              placeholder="Product Description"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="px-3.5 py-2 border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none sm:col-span-3 h-20"
            />
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => handleSave()}
              disabled={saving}
              className="px-4 py-2 bg-brand-primary text-white text-xs font-bold rounded-xl transition-all shadow-md flex items-center gap-1"
            >
              {saving ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Check className="w-3.5 h-3.5" />} Save
            </button>
            <button
              onClick={() => setShowAddForm(false)}
              className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs font-bold rounded-xl transition-all"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {loading ? (
        <div className="flex flex-col items-center justify-center min-h-[40vh] gap-3">
          <Loader2 className="w-8 h-8 text-brand-primary animate-spin" />
          <p className="text-xs font-heading font-extrabold tracking-widest text-brand-textLight uppercase">
            Loading products...
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <div
              key={product.id}
              className={`bg-white rounded-3xl border shadow-sm p-6 flex flex-col justify-between gap-6 transition-all ${
                product.is_active ? "border-slate-100" : "border-rose-100 bg-rose-50/10"
              }`}
            >
              {editingId === product.id ? (
                // Edit form fields
                <div className="space-y-3.5 flex-grow">
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-3 py-1.5 border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none"
                    placeholder="Name"
                  />
                  <input
                    type="number"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: parseFloat(e.target.value) })}
                    className="w-full px-3 py-1.5 border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none"
                    placeholder="Price"
                  />
                  <input
                    type="number"
                    value={formData.stock_grams}
                    onChange={(e) => setFormData({ ...formData, stock_grams: parseInt(e.target.value) })}
                    className="w-full px-3 py-1.5 border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none"
                    placeholder="Stock (grams)"
                  />
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleSave(product.id)}
                      disabled={saving}
                      className="px-3.5 py-1.5 bg-brand-primary text-white text-[10px] font-bold rounded-lg transition-all"
                    >
                      Save
                    </button>
                    <button
                      onClick={() => setEditingId(null)}
                      className="px-3.5 py-1.5 bg-slate-100 text-slate-600 text-[10px] font-bold rounded-lg transition-all"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                // Normal view
                <div className="space-y-4 flex-grow">
                  <div className="flex justify-between items-start gap-4">
                    <div>
                      {product.tag && (
                        <span className="text-[9px] font-extrabold bg-brand-primary/10 text-brand-primary px-2 py-0.5 rounded-full uppercase tracking-wider">
                          {product.tag}
                        </span>
                      )}
                      <h3 className="font-heading text-sm font-extrabold text-slate-800 mt-1">
                        {product.name}
                      </h3>
                      <p className="text-[10px] text-slate-400 mt-0.5">Size label: {product.size_label}</p>
                    </div>

                    {!product.is_active && (
                      <span className="text-[9px] font-extrabold bg-rose-50 text-rose-600 border border-rose-100 px-2 py-0.5 rounded-full uppercase tracking-wider flex items-center gap-0.5">
                        <ShieldAlert className="w-3 h-3" /> Hidden
                      </span>
                    )}
                  </div>

                  <p className="text-[11px] text-slate-500 line-clamp-3 leading-relaxed">
                    {product.description}
                  </p>

                  <div className="pt-4 border-t border-slate-100 flex justify-between items-center text-xs">
                    <div>
                      <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Price</div>
                      <div className="font-heading font-extrabold text-slate-800 text-sm">₹{product.price_inr / 100}</div>
                    </div>

                    <div className="text-right">
                      <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Inventory</div>
                      <div className="font-semibold text-slate-800">{(product.stock_grams / 1000).toFixed(1)} kg</div>
                    </div>
                  </div>
                </div>
              )}

              {/* Card actions */}
              {editingId !== product.id && (
                <div className="flex gap-2 pt-2 border-t border-slate-50">
                  <button
                    onClick={() => handleEditClick(product)}
                    className="flex-grow py-2 bg-slate-50 hover:bg-slate-100 border border-slate-100 text-slate-600 text-[10px] font-bold rounded-xl transition-all flex items-center justify-center gap-1"
                  >
                    <Edit2 className="w-3 h-3" /> Edit Product
                  </button>

                  <button
                    onClick={() => handleToggleActive(product)}
                    className={`px-3 py-2 text-[10px] font-bold rounded-xl transition-all border ${
                      product.is_active
                        ? "bg-rose-50 border-rose-100 text-rose-600 hover:bg-rose-100"
                        : "bg-emerald-50 border-emerald-100 text-emerald-600 hover:bg-emerald-100"
                    }`}
                  >
                    {product.is_active ? "Hide" : "Show"}
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
