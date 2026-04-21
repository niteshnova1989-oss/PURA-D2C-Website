"use client";

import { useCartStore } from "@/lib/cart-store";
import { formatPrice } from "@/lib/utils";
import Link from "next/link";
import { Trash2, ShoppingBag, ArrowRight } from "lucide-react";

const EMOJI_MAP: Record<string, string> = {
  cleanser: "🧼", toner: "💧", serum: "✨", moisturizer: "🧴", mask: "🌿", oil: "🌸", spf: "☀️",
};

const SHIPPING_THRESHOLD = 999;
const SHIPPING_COST = 99;

export default function CartPage() {
  const { items, removeItem, updateQty, subtotal } = useCartStore();
  const sub = subtotal();
  const shipping = sub >= SHIPPING_THRESHOLD ? 0 : SHIPPING_COST;
  const total = sub + shipping;

  if (items.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-24 text-center">
        <ShoppingBag className="w-16 h-16 text-cream-dark mx-auto mb-4" strokeWidth={1} />
        <h2 className="font-serif text-2xl font-semibold text-bark mb-2">Your cart is empty</h2>
        <p className="text-bark-light mb-8">Add some products to get started.</p>
        <Link href="/products" className="inline-flex items-center gap-2 bg-sage text-white px-8 py-3 rounded-full font-medium text-sm hover:bg-sage-dark transition-colors">
          Shop Now <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="font-serif text-3xl font-semibold text-bark mb-8">Your Cart</h1>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Items */}
        <div className="lg:col-span-2 space-y-4">
          {items.map(({ product, quantity }) => (
            <div key={product.id} className="bg-white rounded-2xl p-4 flex items-center gap-4 shadow-soft">
              <Link href={`/products/${product.slug}`}>
                <div className="w-20 h-20 bg-blush rounded-xl flex items-center justify-center text-4xl flex-shrink-0">
                  {EMOJI_MAP[product.category] || "🌿"}
                </div>
              </Link>
              <div className="flex-1 min-w-0">
                <Link href={`/products/${product.slug}`}>
                  <h3 className="font-serif font-semibold text-bark text-sm leading-snug hover:text-sage transition-colors line-clamp-2">
                    {product.name}
                  </h3>
                </Link>
                <p className="text-xs text-bark-light capitalize mt-0.5">{product.category} · {product.volume}</p>
                <p className="text-sage font-semibold text-sm mt-1">{formatPrice(product.price)}</p>
              </div>
              <div className="flex items-center gap-3 flex-shrink-0">
                <div className="flex items-center border border-cream-dark rounded-full overflow-hidden bg-cream/50">
                  <button onClick={() => updateQty(product.id, quantity - 1)} className="px-3 py-1.5 text-bark-light hover:text-bark text-sm">−</button>
                  <span className="px-3 py-1.5 text-bark text-sm font-medium">{quantity}</span>
                  <button onClick={() => updateQty(product.id, quantity + 1)} className="px-3 py-1.5 text-bark-light hover:text-bark text-sm">+</button>
                </div>
                <button onClick={() => removeItem(product.id)} className="text-stone-400 hover:text-clay transition-colors p-1">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-2xl p-6 shadow-soft sticky top-24">
            <h2 className="font-serif text-lg font-semibold text-bark mb-5">Order Summary</h2>
            <div className="space-y-3 text-sm mb-5">
              <div className="flex justify-between text-bark-light">
                <span>Subtotal ({items.reduce((s, i) => s + i.quantity, 0)} items)</span>
                <span className="text-bark">{formatPrice(sub)}</span>
              </div>
              <div className="flex justify-between text-bark-light">
                <span>Shipping</span>
                <span className={shipping === 0 ? "text-sage font-medium" : "text-bark"}>
                  {shipping === 0 ? "FREE" : formatPrice(shipping)}
                </span>
              </div>
              {sub < SHIPPING_THRESHOLD && (
                <p className="text-xs text-clay bg-clay/10 rounded-lg px-3 py-2">
                  Add {formatPrice(SHIPPING_THRESHOLD - sub)} more for free shipping!
                </p>
              )}
              <div className="border-t border-cream-dark pt-3 flex justify-between font-semibold text-bark">
                <span>Total</span>
                <span className="text-sage">{formatPrice(total)}</span>
              </div>
            </div>
            <Link
              href="/checkout"
              className="w-full flex items-center justify-center gap-2 bg-sage text-white py-3 rounded-full font-medium text-sm hover:bg-sage-dark transition-colors"
            >
              Proceed to Checkout <ArrowRight className="w-4 h-4" />
            </Link>
            <Link href="/products" className="block text-center text-sm text-bark-light hover:text-sage mt-3 transition-colors">
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
