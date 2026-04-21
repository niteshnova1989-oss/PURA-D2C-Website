"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useCartStore } from "@/lib/cart-store";
import { formatPrice } from "@/lib/utils";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import Link from "next/link";

const SHIPPING_THRESHOLD = 999;
const SHIPPING_COST = 99;

const INDIAN_STATES = [
  "Andhra Pradesh","Arunachal Pradesh","Assam","Bihar","Chhattisgarh","Goa","Gujarat","Haryana",
  "Himachal Pradesh","Jharkhand","Karnataka","Kerala","Madhya Pradesh","Maharashtra","Manipur",
  "Meghalaya","Mizoram","Nagaland","Odisha","Punjab","Rajasthan","Sikkim","Tamil Nadu","Telangana",
  "Tripura","Uttar Pradesh","Uttarakhand","West Bengal","Delhi","Jammu & Kashmir",
];

export default function CheckoutPage() {
  const router = useRouter();
  const { items, subtotal, clearCart } = useCartStore();
  const sub = subtotal();
  const shipping = sub >= SHIPPING_THRESHOLD ? 0 : SHIPPING_COST;
  const tax = Math.round(sub * 0.18);
  const total = sub + shipping + tax;

  const [form, setForm] = useState({
    name: "", email: "", phone: "",
    line1: "", line2: "", city: "", state: "Maharashtra", pincode: "",
  });
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  function validate() {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = "Required";
    if (!form.email.includes("@")) e.email = "Valid email required";
    if (form.phone.length < 10) e.phone = "Valid phone required";
    if (!form.line1.trim()) e.line1 = "Required";
    if (!form.city.trim()) e.city = "Required";
    if (form.pincode.length !== 6) e.pincode = "6-digit pincode required";
    return e;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    if (items.length === 0) return;

    setLoading(true);
    const res = await fetch("/api/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        items: items.map(({ product, quantity }) => ({
          productId: product.id,
          name: product.name,
          price: product.price,
          quantity,
          image: product.images?.[0] || null,
        })),
        shippingAddress: form,
        subtotal: sub,
        shipping,
        tax,
        total,
      }),
    });
    const json = await res.json();
    setLoading(false);

    if (json.success) {
      clearCart();
      router.push(`/orders/${json.data.id}?new=1`);
    } else if (res.status === 401) {
      router.push("/account/login?callbackUrl=/checkout");
    }
  }

  const f = (k: keyof typeof form, v: string) => setForm({ ...form, [k]: v });

  if (items.length === 0) {
    return (
      <div className="max-w-xl mx-auto px-4 py-24 text-center">
        <p className="text-4xl mb-4">🛍️</p>
        <h2 className="font-serif text-2xl font-semibold text-bark mb-4">Your cart is empty</h2>
        <Link href="/products" className="inline-flex items-center gap-2 bg-sage text-white px-8 py-3 rounded-full text-sm font-medium">Shop Now</Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <Link href="/cart" className="inline-flex items-center gap-2 text-sm text-bark-light hover:text-sage mb-8 transition-colors">
        <ArrowLeft className="w-4 h-4" /> Back to Cart
      </Link>
      <h1 className="font-serif text-3xl font-semibold text-bark mb-8">Checkout</h1>

      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left — address form */}
          <div className="lg:col-span-2 space-y-6">
            {/* Contact */}
            <div className="bg-white rounded-2xl p-6 shadow-soft">
              <h2 className="font-serif text-lg font-semibold text-bark mb-5">Contact Information</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { key: "name", label: "Full Name", type: "text", placeholder: "Priya Sharma" },
                  { key: "email", label: "Email", type: "email", placeholder: "you@example.com" },
                  { key: "phone", label: "Phone", type: "tel", placeholder: "9876543210" },
                ].map(({ key, label, type, placeholder }) => (
                  <div key={key} className={key === "name" ? "sm:col-span-2" : ""}>
                    <label className="block text-sm font-medium text-bark mb-1.5">{label}</label>
                    <input
                      type={type} placeholder={placeholder}
                      value={form[key as keyof typeof form]}
                      onChange={(e) => f(key as keyof typeof form, e.target.value)}
                      className={`w-full border rounded-xl px-4 py-2.5 text-sm focus:outline-none bg-cream/50 ${errors[key] ? "border-red-400 focus:border-red-400" : "border-cream-dark focus:border-sage"}`}
                    />
                    {errors[key] && <p className="text-xs text-red-500 mt-1">{errors[key]}</p>}
                  </div>
                ))}
              </div>
            </div>

            {/* Shipping address */}
            <div className="bg-white rounded-2xl p-6 shadow-soft">
              <h2 className="font-serif text-lg font-semibold text-bark mb-5">Shipping Address</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-sm font-medium text-bark mb-1.5">Address Line 1</label>
                  <input
                    type="text" placeholder="House/Flat No., Street"
                    value={form.line1} onChange={(e) => f("line1", e.target.value)}
                    className={`w-full border rounded-xl px-4 py-2.5 text-sm focus:outline-none bg-cream/50 ${errors.line1 ? "border-red-400" : "border-cream-dark focus:border-sage"}`}
                  />
                  {errors.line1 && <p className="text-xs text-red-500 mt-1">{errors.line1}</p>}
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-sm font-medium text-bark mb-1.5">Address Line 2 <span className="text-stone-500">(optional)</span></label>
                  <input
                    type="text" placeholder="Area, Landmark"
                    value={form.line2} onChange={(e) => f("line2", e.target.value)}
                    className="w-full border border-cream-dark rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-sage bg-cream/50"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-bark mb-1.5">City</label>
                  <input
                    type="text" placeholder="Mumbai"
                    value={form.city} onChange={(e) => f("city", e.target.value)}
                    className={`w-full border rounded-xl px-4 py-2.5 text-sm focus:outline-none bg-cream/50 ${errors.city ? "border-red-400" : "border-cream-dark focus:border-sage"}`}
                  />
                  {errors.city && <p className="text-xs text-red-500 mt-1">{errors.city}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-bark mb-1.5">State</label>
                  <select
                    value={form.state} onChange={(e) => f("state", e.target.value)}
                    className="w-full border border-cream-dark rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-sage bg-cream/50"
                  >
                    {INDIAN_STATES.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-bark mb-1.5">Pincode</label>
                  <input
                    type="text" placeholder="400001" maxLength={6}
                    value={form.pincode} onChange={(e) => f("pincode", e.target.value.replace(/\D/g, ""))}
                    className={`w-full border rounded-xl px-4 py-2.5 text-sm focus:outline-none bg-cream/50 ${errors.pincode ? "border-red-400" : "border-cream-dark focus:border-sage"}`}
                  />
                  {errors.pincode && <p className="text-xs text-red-500 mt-1">{errors.pincode}</p>}
                </div>
              </div>
            </div>

            {/* Payment — simulated */}
            <div className="bg-white rounded-2xl p-6 shadow-soft">
              <h2 className="font-serif text-lg font-semibold text-bark mb-2">Payment</h2>
              <div className="flex items-center gap-3 bg-sage/5 border border-sage/20 rounded-xl px-4 py-3">
                <ShieldCheck className="w-5 h-5 text-sage flex-shrink-0" />
                <div>
                  <p className="text-sm font-medium text-bark">Demo Mode — No real payment</p>
                  <p className="text-xs text-bark-light mt-0.5">This is a simulated checkout. Click &quot;Place Order&quot; to complete.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right — order summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl p-6 shadow-soft sticky top-24">
              <h2 className="font-serif text-lg font-semibold text-bark mb-5">Order Summary</h2>
              <div className="space-y-3 mb-5">
                {items.map(({ product, quantity }) => (
                  <div key={product.id} className="flex justify-between text-sm">
                    <span className="text-bark-light line-clamp-1 flex-1 mr-2">{product.name} ×{quantity}</span>
                    <span className="text-bark flex-shrink-0">{formatPrice(product.price * quantity)}</span>
                  </div>
                ))}
              </div>
              <div className="border-t border-cream-dark pt-4 space-y-2 text-sm mb-5">
                <div className="flex justify-between text-bark-light">
                  <span>Subtotal</span><span>{formatPrice(sub)}</span>
                </div>
                <div className="flex justify-between text-bark-light">
                  <span>Shipping</span>
                  <span className={shipping === 0 ? "text-sage" : ""}>{shipping === 0 ? "FREE" : formatPrice(shipping)}</span>
                </div>
                <div className="flex justify-between text-bark-light">
                  <span>GST (18%)</span><span>{formatPrice(tax)}</span>
                </div>
                <div className="border-t border-cream-dark pt-2 flex justify-between font-semibold text-bark">
                  <span>Total</span><span className="text-sage">{formatPrice(total)}</span>
                </div>
              </div>
              <button
                type="submit" disabled={loading}
                className="w-full bg-sage text-white py-3.5 rounded-full font-medium text-sm hover:bg-sage-dark transition-colors disabled:opacity-60"
              >
                {loading ? "Placing Order…" : `Place Order · ${formatPrice(total)}`}
              </button>
              <p className="text-xs text-stone-500 text-center mt-3">🔒 Secure simulated checkout</p>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
