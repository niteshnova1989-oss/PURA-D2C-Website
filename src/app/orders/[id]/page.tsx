"use client";

import { useEffect, useState, Suspense } from "react";
import { useParams, useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import { CheckCircle, Package, ArrowRight, Truck } from "lucide-react";
import { formatPrice } from "@/lib/utils";
import type { Order } from "@/types";

const EMOJI_MAP: Record<string, string> = {
  cleanser: "🧼", toner: "💧", serum: "✨", moisturizer: "🧴", mask: "🌿", oil: "🌸", spf: "☀️",
};

const STATUS_STEPS = ["PENDING", "PROCESSING", "SHIPPED", "DELIVERED"];
const STATUS_LABELS: Record<string, string> = {
  PENDING: "Order Placed", PROCESSING: "Processing", SHIPPED: "Shipped", DELIVERED: "Delivered",
};

function OrderDetail() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const searchParams = useSearchParams();
  const isNew = searchParams.get("new") === "1";
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(`/api/orders/${id}`)
      .then((r) => {
        if (r.status === 401) {
          router.push(`/account/login?callbackUrl=/orders/${id}`);
          return null;
        }
        return r.json();
      })
      .then((j) => {
        if (!j) return;
        if (j.success) setOrder(j.data);
        else setError("Order not found");
        setLoading(false);
      });
  }, [id, router]);

  if (loading) return <div className="flex justify-center py-24"><div className="w-8 h-8 border-2 border-sage border-t-transparent rounded-full animate-spin" /></div>;
  if (error || !order) return (
    <div className="max-w-xl mx-auto px-4 py-24 text-center">
      <p className="text-4xl mb-4">📦</p>
      <h2 className="font-serif text-2xl font-semibold text-bark mb-4">Order not found</h2>
      <Link href="/account" className="text-sage underline text-sm">Go to My Orders</Link>
    </div>
  );

  const currentStep = STATUS_STEPS.indexOf(order.status);
  const addr = order.shippingAddress as unknown as Record<string, string>;

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10">
      {/* Confirmation banner */}
      {isNew && (
        <div className="bg-sage rounded-2xl p-6 text-center mb-8">
          <CheckCircle className="w-12 h-12 text-white mx-auto mb-3" strokeWidth={1.5} />
          <h1 className="font-serif text-2xl font-semibold text-white mb-1">Order Confirmed! 🎉</h1>
          <p className="text-white/80 text-sm">Thank you, {addr.name}. Your order is being prepared.</p>
        </div>
      )}

      {!isNew && (
        <div className="flex items-center gap-3 mb-8">
          <Package className="w-6 h-6 text-sage" />
          <h1 className="font-serif text-2xl font-semibold text-bark">Order Details</h1>
        </div>
      )}

      {/* Order ID + status */}
      <div className="bg-white rounded-2xl p-6 shadow-soft mb-5">
        <div className="flex flex-wrap justify-between gap-4 mb-6">
          <div>
            <p className="text-xs text-bark-light uppercase tracking-widest mb-1">Order ID</p>
            <p className="font-mono text-sm font-semibold text-bark">{order.id.slice(0, 8).toUpperCase()}</p>
          </div>
          <div>
            <p className="text-xs text-bark-light uppercase tracking-widest mb-1">Date</p>
            <p className="text-sm text-bark">{new Date(order.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}</p>
          </div>
          <div>
            <p className="text-xs text-bark-light uppercase tracking-widest mb-1">Status</p>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full bg-sage/10 text-sage capitalize">
              <span className="w-1.5 h-1.5 rounded-full bg-sage" />{order.status}
            </span>
          </div>
        </div>

        {/* Progress tracker */}
        <div className="flex items-center justify-between">
          {STATUS_STEPS.map((step, i) => (
            <div key={step} className="flex items-center flex-1">
              <div className="flex flex-col items-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${i <= currentStep ? "bg-sage text-white" : "bg-cream-dark text-stone-500"}`}>
                  {i < currentStep ? "✓" : i + 1}
                </div>
                <span className={`text-[10px] mt-1 text-center ${i <= currentStep ? "text-sage font-medium" : "text-stone-500"}`}>{STATUS_LABELS[step]}</span>
              </div>
              {i < STATUS_STEPS.length - 1 && (
                <div className={`flex-1 h-0.5 mx-1 ${i < currentStep ? "bg-sage" : "bg-cream-dark"}`} />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Items */}
      <div className="bg-white rounded-2xl p-6 shadow-soft mb-5">
        <h2 className="font-serif text-lg font-semibold text-bark mb-4">Items Ordered</h2>
        <div className="space-y-4">
          {order.orderItems.map((item) => (
            <div key={item.id} className="flex items-center gap-4">
              <div className="w-14 h-14 bg-blush rounded-xl flex items-center justify-center text-2xl flex-shrink-0">
                {EMOJI_MAP["serum"] || "🌿"}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-medium text-bark text-sm line-clamp-1">{item.name}</p>
                <p className="text-xs text-bark-light">Qty: {item.quantity}</p>
              </div>
              <p className="text-sage font-semibold text-sm">{formatPrice(item.price * item.quantity)}</p>
            </div>
          ))}
        </div>
        <div className="border-t border-cream-dark mt-5 pt-4 space-y-2 text-sm">
          <div className="flex justify-between text-bark-light"><span>Subtotal</span><span>{formatPrice(order.subtotal)}</span></div>
          <div className="flex justify-between text-bark-light"><span>Shipping</span><span>{order.shipping === 0 ? "FREE" : formatPrice(order.shipping)}</span></div>
          <div className="flex justify-between text-bark-light"><span>GST</span><span>{formatPrice(order.tax)}</span></div>
          <div className="flex justify-between font-semibold text-bark border-t border-cream-dark pt-2">
            <span>Total</span><span className="text-sage">{formatPrice(order.total)}</span>
          </div>
        </div>
      </div>

      {/* Shipping address */}
      <div className="bg-white rounded-2xl p-6 shadow-soft mb-8">
        <div className="flex items-center gap-2 mb-3">
          <Truck className="w-4 h-4 text-sage" />
          <h2 className="font-serif text-lg font-semibold text-bark">Shipping Address</h2>
        </div>
        <p className="text-sm text-bark-light leading-relaxed">
          {addr.name}<br />
          {addr.line1}{addr.line2 ? `, ${addr.line2}` : ""}<br />
          {addr.city}, {addr.state} – {addr.pincode}<br />
          📞 {addr.phone}
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <Link href="/products" className="flex items-center justify-center gap-2 bg-sage text-white px-8 py-3 rounded-full font-medium text-sm hover:bg-sage-dark transition-colors">
          Continue Shopping <ArrowRight className="w-4 h-4" />
        </Link>
        <Link href="/account" className="flex items-center justify-center border border-bark text-bark px-8 py-3 rounded-full font-medium text-sm hover:bg-bark hover:text-cream transition-colors">
          My Orders
        </Link>
      </div>
    </div>
  );
}

export default function OrderDetailPage() {
  return (
    <Suspense>
      <OrderDetail />
    </Suspense>
  );
}
