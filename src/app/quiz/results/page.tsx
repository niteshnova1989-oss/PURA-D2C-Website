"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Sparkles, RotateCcw, ShoppingBag } from "lucide-react";
import { useCartStore } from "@/lib/cart-store";
import { formatPrice } from "@/lib/utils";
import type { Product } from "@/types";

const EMOJI_MAP: Record<string, string> = {
  cleanser: "🧼", toner: "💧", serum: "✨", moisturizer: "🧴", mask: "🌿", oil: "🌸", spf: "☀️",
};

interface QuizResult {
  skinType: string;
  concerns: string[];
  aiSummary: string;
  products: Product[];
}

export default function QuizResultsPage() {
  const router = useRouter();
  const [result, setResult] = useState<QuizResult | null>(null);
  const addItem = useCartStore((s) => s.addItem);
  const [added, setAdded] = useState<string | null>(null);

  useEffect(() => {
    const stored = sessionStorage.getItem("quiz_result");
    if (!stored) { router.push("/quiz"); return; }
    setResult(JSON.parse(stored));
  }, [router]);

  if (!result) return null;

  function handleAdd(product: Product) {
    addItem(product);
    setAdded(product.id);
    setTimeout(() => setAdded(null), 1500);
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
      {/* Hero result card */}
      <div className="bg-sage rounded-3xl p-8 md:p-10 text-center mb-10">
        <div className="w-14 h-14 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
          <Sparkles className="w-7 h-7 text-white" />
        </div>
        <p className="text-sage-light text-xs font-semibold uppercase tracking-widest mb-2">Your Skin Profile</p>
        <h1 className="font-serif text-3xl md:text-4xl font-semibold text-white mb-2 capitalize">
          {result.skinType} Skin
        </h1>
        <div className="flex justify-center gap-2 flex-wrap mb-6">
          {result.concerns.map((c) => (
            <span key={c} className="capitalize text-xs font-medium bg-white/20 text-white px-3 py-1 rounded-full">{c}</span>
          ))}
        </div>
        <p className="text-white/90 leading-relaxed max-w-xl mx-auto text-sm md:text-base">
          {result.aiSummary}
        </p>
      </div>

      {/* Recommended products */}
      <div className="mb-8">
        <h2 className="font-serif text-2xl font-semibold text-bark mb-1">Your Personalised Routine</h2>
        <p className="text-bark-light text-sm">Curated based on your skin quiz answers</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-5 mb-10">
        {result.products.map((product) => (
          <div key={product.id} className="bg-white rounded-2xl overflow-hidden shadow-soft">
            <Link href={`/products/${product.slug}`}>
              <div className="aspect-square bg-blush flex items-center justify-center text-5xl">
                {EMOJI_MAP[product.category] || "🌿"}
              </div>
            </Link>
            <div className="p-4">
              <span className="text-[10px] font-semibold uppercase tracking-widest text-sage capitalize">{product.category}</span>
              <Link href={`/products/${product.slug}`}>
                <h3 className="font-serif text-sm font-semibold text-bark leading-snug mt-1 mb-2 line-clamp-2 hover:text-sage transition-colors">
                  {product.name}
                </h3>
              </Link>
              <div className="flex items-center justify-between">
                <span className="text-sage font-semibold text-sm">{formatPrice(product.price)}</span>
                <button
                  onClick={() => handleAdd(product)}
                  className={`p-2 rounded-full transition-colors ${
                    added === product.id ? "bg-sage-dark text-white" : "bg-sage text-white hover:bg-sage-dark"
                  }`}
                  aria-label="Add to cart"
                >
                  <ShoppingBag className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Link
          href="/cart"
          className="flex items-center justify-center gap-2 bg-sage text-white px-8 py-3 rounded-full font-medium text-sm hover:bg-sage-dark transition-colors"
        >
          View Cart & Checkout
        </Link>
        <button
          onClick={() => { sessionStorage.removeItem("quiz_result"); router.push("/quiz"); }}
          className="flex items-center justify-center gap-2 border border-bark text-bark px-8 py-3 rounded-full font-medium text-sm hover:bg-bark hover:text-cream transition-colors"
        >
          <RotateCcw className="w-4 h-4" /> Retake Quiz
        </button>
      </div>
    </div>
  );
}
