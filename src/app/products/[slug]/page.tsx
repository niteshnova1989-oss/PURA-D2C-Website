"use client";

import { useEffect, useState } from "react";
import { useParams, notFound } from "next/navigation";
import { Star, ShoppingBag, ArrowLeft, CheckCircle } from "lucide-react";
import Link from "next/link";
import { useCartStore } from "@/lib/cart-store";
import { formatPrice } from "@/lib/utils";
import type { Product } from "@/types";

const EMOJI_MAP: Record<string, string> = {
  cleanser: "🧼", toner: "💧", serum: "✨", moisturizer: "🧴", mask: "🌿", oil: "🌸", spf: "☀️",
};

export default function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const addItem = useCartStore((s) => s.addItem);

  useEffect(() => {
    fetch(`/api/products/${slug}`)
      .then((r) => r.json())
      .then((j) => { setProduct(j.data || null); setLoading(false); });
  }, [slug]);

  if (loading) return (
    <div className="max-w-7xl mx-auto px-4 py-16 flex justify-center">
      <div className="w-8 h-8 border-2 border-sage border-t-transparent rounded-full animate-spin" />
    </div>
  );
  if (!product) return notFound();

  const discount = product.comparePrice
    ? Math.round((1 - product.price / product.comparePrice) * 100)
    : null;

  function handleAddToCart() {
    if (!product) return;
    addItem(product, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <Link href="/products" className="inline-flex items-center gap-2 text-sm text-bark-light hover:text-sage mb-8 transition-colors">
        <ArrowLeft className="w-4 h-4" /> Back to products
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Image */}
        <div className="bg-blush rounded-3xl aspect-square flex items-center justify-center text-[10rem]">
          {EMOJI_MAP[product.category] || "🌿"}
        </div>

        {/* Info */}
        <div>
          <span className="inline-block text-xs font-semibold uppercase tracking-widest text-sage mb-3 bg-sage/10 px-3 py-1 rounded-full capitalize">
            {product.category}
          </span>
          <h1 className="font-serif text-3xl md:text-4xl font-semibold text-bark mb-3">{product.name}</h1>

          <div className="flex items-center gap-3 mb-4">
            <div className="flex items-center gap-1">
              {[1,2,3,4,5].map((s) => (
                <Star key={s} className={`w-4 h-4 ${s <= Math.round(product.rating) ? "fill-clay text-clay" : "text-stone-300"}`} />
              ))}
            </div>
            <span className="text-sm text-bark-light">{product.rating.toFixed(1)} · {product.reviewCount} reviews</span>
          </div>

          <div className="flex items-baseline gap-3 mb-6">
            <span className="text-3xl font-semibold text-sage">{formatPrice(product.price)}</span>
            {product.comparePrice && (
              <>
                <span className="text-lg text-stone-500 line-through">{formatPrice(product.comparePrice)}</span>
                <span className="text-sm font-semibold text-clay bg-clay/10 px-2 py-0.5 rounded-full">{discount}% off</span>
              </>
            )}
          </div>

          <p className="text-bark-light leading-relaxed mb-6">{product.description}</p>

          {product.volume && (
            <p className="text-sm text-bark-light mb-6">Volume: <span className="text-bark font-medium">{product.volume}</span></p>
          )}

          {/* Qty + Add to cart */}
          <div className="flex items-center gap-4 mb-6">
            <div className="flex items-center border border-cream-dark rounded-full overflow-hidden bg-white">
              <button onClick={() => setQty(Math.max(1, qty - 1))} className="px-4 py-2 text-bark-light hover:text-bark transition-colors text-lg">−</button>
              <span className="px-4 py-2 text-bark font-medium w-10 text-center">{qty}</span>
              <button onClick={() => setQty(qty + 1)} className="px-4 py-2 text-bark-light hover:text-bark transition-colors text-lg">+</button>
            </div>
            <button
              onClick={handleAddToCart}
              className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-full font-medium text-sm transition-all ${
                added ? "bg-sage-dark text-white" : "bg-sage text-white hover:bg-sage-dark"
              }`}
            >
              {added ? <><CheckCircle className="w-4 h-4" /> Added!</> : <><ShoppingBag className="w-4 h-4" /> Add to Cart</>}
            </button>
          </div>

          {/* Skin types */}
          {product.skinTypes.length > 0 && (
            <div className="mb-4">
              <p className="text-xs font-semibold uppercase tracking-widest text-bark mb-2">Best For</p>
              <div className="flex flex-wrap gap-2">
                {product.skinTypes.map((s) => (
                  <span key={s} className="text-xs capitalize px-3 py-1 bg-cream-dark rounded-full text-bark-light">{s}</span>
                ))}
              </div>
            </div>
          )}

          {/* Concerns */}
          {product.concerns.length > 0 && (
            <div className="mb-4">
              <p className="text-xs font-semibold uppercase tracking-widest text-bark mb-2">Targets</p>
              <div className="flex flex-wrap gap-2">
                {product.concerns.map((c) => (
                  <span key={c} className="text-xs capitalize px-3 py-1 bg-blush rounded-full text-bark-light">{c}</span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Ingredients + How to Use */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
        <div className="bg-white rounded-2xl p-6 shadow-soft">
          <h3 className="font-serif text-lg font-semibold text-bark mb-4">Key Ingredients</h3>
          <ul className="space-y-2">
            {product.ingredients.map((ing) => (
              <li key={ing} className="flex items-start gap-2 text-sm text-bark-light">
                <span className="text-sage mt-0.5">•</span>{ing}
              </li>
            ))}
          </ul>
        </div>
        {product.howToUse && (
          <div className="bg-white rounded-2xl p-6 shadow-soft">
            <h3 className="font-serif text-lg font-semibold text-bark mb-4">How to Use</h3>
            <p className="text-sm text-bark-light leading-relaxed">{product.howToUse}</p>
          </div>
        )}
      </div>
    </div>
  );
}
