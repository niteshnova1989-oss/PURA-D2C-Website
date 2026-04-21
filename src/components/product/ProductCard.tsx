"use client";

import Link from "next/link";
import { ShoppingBag, Star } from "lucide-react";
import { useCartStore } from "@/lib/cart-store";
import { formatPrice } from "@/lib/utils";
import type { Product } from "@/types";

const EMOJI_MAP: Record<string, string> = {
  cleanser: "🧼", toner: "💧", serum: "✨", moisturizer: "🧴", mask: "🌿", oil: "🌸", spf: "☀️",
};

export default function ProductCard({ product }: { product: Product }) {
  const addItem = useCartStore((s) => s.addItem);

  return (
    <div className="group bg-white rounded-2xl overflow-hidden shadow-soft hover:shadow-hover transition-all duration-300">
      <Link href={`/products/${product.slug}`}>
        <div className="aspect-square bg-blush flex items-center justify-center text-6xl group-hover:scale-105 transition-transform duration-300 cursor-pointer">
          {EMOJI_MAP[product.category] || "🌿"}
        </div>
      </Link>
      <div className="p-4">
        <span className="inline-block text-[10px] font-semibold uppercase tracking-widest text-sage mb-2 bg-sage/10 px-2 py-0.5 rounded-full">
          {product.category}
        </span>
        <Link href={`/products/${product.slug}`}>
          <h3 className="font-serif text-sm font-semibold text-bark leading-snug mb-1 line-clamp-2 hover:text-sage transition-colors">
            {product.name}
          </h3>
        </Link>
        <div className="flex items-center gap-1 mb-3">
          <Star className="w-3 h-3 fill-clay text-clay" />
          <span className="text-xs text-bark-light">{product.rating.toFixed(1)} ({product.reviewCount})</span>
        </div>
        <div className="flex items-center justify-between">
          <div>
            <span className="font-semibold text-sage text-sm">{formatPrice(product.price)}</span>
            {product.comparePrice && (
              <span className="text-xs text-stone-500 line-through ml-2">{formatPrice(product.comparePrice)}</span>
            )}
          </div>
          <button
            onClick={() => addItem(product)}
            className="bg-sage text-white p-2 rounded-full hover:bg-sage-dark transition-colors"
            aria-label="Add to cart"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
