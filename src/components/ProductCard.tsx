"use client";

import React from "react";
import { useCart } from "@/context/CartContext";
import { Plus, ShoppingCart } from "lucide-react";

export interface Product {
  id: string;
  name: string;
  price: number;
  size: string;
  description: string;
  image: string;
  tag?: string;
}

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();

  return (
    <div className="group bg-white rounded-2xl sm:rounded-3xl border border-emerald-950/5 p-3 sm:p-4 flex flex-col justify-between h-full relative hover:shadow-[0_20px_40px_-15px_rgba(12,24,16,0.06)] hover:border-brand-secondary/20 transition-all duration-300">
      {product.tag && (
        <span className="absolute top-3 left-3 sm:top-4 sm:left-4 z-10 text-[8px] sm:text-[9px] font-heading font-extrabold tracking-widest uppercase bg-white/90 backdrop-blur-md text-brand-primary border border-brand-primary/10 px-2 py-1 sm:px-3 sm:py-1.5 rounded-full shadow-sm">
          {product.tag}
        </span>
      )}

      {/* Image Container */}
      <div className="relative w-full aspect-[4/3] rounded-xl sm:rounded-2xl overflow-hidden bg-emerald-50/20 mb-3 sm:mb-4 flex items-center justify-center border border-emerald-950/5">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/5 to-transparent"></div>
      </div>

      {/* Product Information */}
      <div className="flex-grow flex flex-col justify-between">
        <div>
          <h3 className="font-heading text-xs sm:text-base font-bold text-brand-textDark group-hover:text-brand-primary transition-colors duration-200 line-clamp-1 sm:line-clamp-none">
            {product.name}
          </h3>
          
          <div className="flex items-baseline gap-1 mt-0.5 sm:mt-1">
            <span className="text-sm sm:text-lg font-heading font-extrabold text-brand-primary">₹{product.price}</span>
            <span className="text-[10px] sm:text-xs text-brand-textLight">/ {product.size}</span>
          </div>

          <p className="text-[10px] sm:text-xs text-brand-textLight line-clamp-2 leading-relaxed mt-1.5 sm:mt-2.5">
            {product.description}
          </p>
        </div>

        <button
          onClick={() => addToCart({ id: product.id, name: product.name, price: product.price, size: product.size, image: product.image })}
          className="w-full mt-3 sm:mt-5 py-2 sm:py-3 rounded-lg sm:rounded-xl bg-brand-primary hover:bg-brand-primaryDark text-white text-[10px] sm:text-xs font-heading font-extrabold uppercase tracking-wider flex items-center justify-center gap-1 sm:gap-1.5 transition-all duration-300 hover:scale-[1.01] active:scale-[0.99] shadow-[0_4px_12px_rgba(17,94,46,0.12)] hover:shadow-[0_6px_20px_rgba(17,94,46,0.22)]"
          aria-label={`Add ${product.name} to Cart`}
        >
          <Plus className="w-3.5 h-3.5" />
          Add
        </button>
      </div>
    </div>
  );
};
export default ProductCard;
