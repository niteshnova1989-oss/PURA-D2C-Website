"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Package, ChevronRight, ArrowLeft } from "lucide-react";
import { formatPrice } from "@/lib/utils";
import type { Order } from "@/types";

const STATUS_COLORS: Record<string, string> = {
  PENDING: "bg-yellow-100 text-yellow-700",
  PROCESSING: "bg-blue-100 text-blue-700",
  SHIPPED: "bg-purple-100 text-purple-700",
  DELIVERED: "bg-sage/10 text-sage",
  CANCELLED: "bg-red-100 text-red-700",
};

export default function OrdersPage() {
  const router = useRouter();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/orders")
      .then((r) => {
        if (r.status === 401) { router.push("/account/login?callbackUrl=/orders"); return null; }
        return r.json();
      })
      .then((j) => {
        if (j) { setOrders(j.data || []); setLoading(false); }
      });
  }, [router]);

  if (loading) return (
    <div className="flex justify-center py-24">
      <div className="w-8 h-8 border-2 border-sage border-t-transparent rounded-full animate-spin" />
    </div>
  );

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10">
      <div className="flex items-center gap-3 mb-8">
        <Link href="/account" className="text-bark-light hover:text-sage transition-colors">
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <h1 className="font-serif text-3xl font-semibold text-bark">My Orders</h1>
      </div>

      {orders.length === 0 ? (
        <div className="bg-white rounded-2xl p-16 shadow-soft text-center">
          <Package className="w-12 h-12 text-cream-dark mx-auto mb-3" strokeWidth={1} />
          <h3 className="font-serif text-lg font-semibold text-bark mb-2">No orders yet</h3>
          <p className="text-bark-light text-sm mb-6">Your order history will appear here.</p>
          <Link href="/products" className="inline-flex items-center gap-2 bg-sage text-white px-6 py-2.5 rounded-full text-sm font-medium hover:bg-sage-dark transition-colors">
            Start Shopping
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => {
            const addr = order.shippingAddress as unknown as Record<string, string>;
            return (
              <Link
                key={order.id}
                href={`/orders/${order.id}`}
                className="bg-white rounded-2xl p-5 shadow-soft flex items-center justify-between gap-4 hover:shadow-hover transition-shadow group"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-blush rounded-xl flex items-center justify-center text-xl flex-shrink-0">📦</div>
                  <div>
                    <p className="font-mono text-xs text-bark-light mb-1">{order.id.slice(0, 8).toUpperCase()}</p>
                    <p className="font-medium text-bark text-sm">{order.orderItems.length} item{order.orderItems.length !== 1 ? "s" : ""}</p>
                    <p className="text-xs text-bark-light mt-0.5">
                      {new Date(order.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                      {addr?.city ? ` · ${addr.city}` : ""}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3 flex-shrink-0">
                  <div className="text-right">
                    <p className="font-semibold text-sage text-sm">{formatPrice(order.total)}</p>
                    <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full capitalize ${STATUS_COLORS[order.status] || "bg-gray-100 text-gray-600"}`}>
                      {order.status.toLowerCase()}
                    </span>
                  </div>
                  <ChevronRight className="w-4 h-4 text-stone-400 group-hover:text-sage transition-colors" />
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
