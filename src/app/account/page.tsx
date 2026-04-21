"use client";

import { useEffect, useState } from "react";
import { useSession, signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { User, Package, Sparkles, LogOut, ChevronRight, ShoppingBag } from "lucide-react";
import { formatPrice } from "@/lib/utils";
import type { Order } from "@/types";

const STATUS_COLORS: Record<string, string> = {
  PENDING: "bg-yellow-100 text-yellow-700",
  PROCESSING: "bg-blue-100 text-blue-700",
  SHIPPED: "bg-purple-100 text-purple-700",
  DELIVERED: "bg-sage/10 text-sage",
  CANCELLED: "bg-red-100 text-red-700",
};

export default function AccountPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loadingOrders, setLoadingOrders] = useState(true);
  const [activeTab, setActiveTab] = useState<"orders" | "profile">("orders");

  useEffect(() => {
    if (status === "unauthenticated") router.push("/account/login");
  }, [status, router]);

  useEffect(() => {
    if (status === "authenticated") {
      fetch("/api/orders")
        .then((r) => {
          if (r.status === 401) { router.push("/account/login"); return null; }
          return r.json();
        })
        .then((j) => { if (j) { setOrders(j.data || []); setLoadingOrders(false); } });
    }
  }, [status]);

  if (status === "loading" || status === "unauthenticated") {
    return <div className="flex justify-center py-24"><div className="w-8 h-8 border-2 border-sage border-t-transparent rounded-full animate-spin" /></div>;
  }

  const user = session?.user;
  if (!user) return null;
  const initials = user.name?.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase() || "U";

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Profile header */}
      <div className="bg-white rounded-3xl p-6 shadow-soft mb-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 bg-sage rounded-full flex items-center justify-center text-white font-serif font-semibold text-xl">
            {initials}
          </div>
          <div>
            <h1 className="font-serif text-xl font-semibold text-bark">{user.name || "Welcome"}</h1>
            <p className="text-bark-light text-sm">{user.email}</p>
          </div>
        </div>
        <button
          onClick={() => signOut({ callbackUrl: "/" })}
          className="flex items-center gap-2 text-sm text-bark-light hover:text-clay transition-colors"
        >
          <LogOut className="w-4 h-4" /> Sign Out
        </button>
      </div>

      {/* Quick links */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        {[
          { href: "/products", icon: <ShoppingBag className="w-5 h-5" />, label: "Shop" },
          { href: "/quiz", icon: <Sparkles className="w-5 h-5" />, label: "Skin Quiz" },
          { href: "#orders", icon: <Package className="w-5 h-5" />, label: "Orders", onClick: () => setActiveTab("orders") },
        ].map((item) => (
          item.onClick ? (
            <button
              key={item.label}
              onClick={item.onClick}
              className="bg-white rounded-2xl p-4 shadow-soft flex flex-col items-center gap-2 hover:shadow-hover transition-shadow text-bark-light hover:text-sage"
            >
              {item.icon}
              <span className="text-xs font-medium">{item.label}</span>
            </button>
          ) : (
            <Link
              key={item.label}
              href={item.href}
              className="bg-white rounded-2xl p-4 shadow-soft flex flex-col items-center gap-2 hover:shadow-hover transition-shadow text-bark-light hover:text-sage"
            >
              {item.icon}
              <span className="text-xs font-medium">{item.label}</span>
            </Link>
          )
        ))}
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-cream-dark rounded-xl p-1 mb-6 w-fit">
        {(["orders", "profile"] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-5 py-2 rounded-lg text-sm font-medium transition-colors capitalize ${activeTab === tab ? "bg-white text-bark shadow-soft" : "text-bark-light hover:text-bark"}`}
          >
            {tab === "orders" ? "My Orders" : "Profile"}
          </button>
        ))}
      </div>

      {/* Orders tab */}
      {activeTab === "orders" && (
        <div>
          {loadingOrders ? (
            <div className="space-y-4">
              {[1,2,3].map((i) => <div key={i} className="h-24 bg-white rounded-2xl animate-pulse" />)}
            </div>
          ) : orders.length === 0 ? (
            <div className="bg-white rounded-2xl p-12 shadow-soft text-center">
              <Package className="w-12 h-12 text-cream-dark mx-auto mb-3" strokeWidth={1} />
              <h3 className="font-serif text-lg font-semibold text-bark mb-2">No orders yet</h3>
              <p className="text-bark-light text-sm mb-5">Start shopping to see your orders here.</p>
              <Link href="/products" className="inline-flex items-center gap-2 bg-sage text-white px-6 py-2.5 rounded-full text-sm font-medium hover:bg-sage-dark transition-colors">
                Shop Now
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
                          {new Date(order.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })} · {addr?.city}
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
      )}

      {/* Profile tab */}
      {activeTab === "profile" && (
        <div className="bg-white rounded-2xl p-6 shadow-soft">
          <div className="flex items-center gap-3 mb-6">
            <User className="w-5 h-5 text-sage" />
            <h2 className="font-serif text-lg font-semibold text-bark">Profile Details</h2>
          </div>
          <div className="space-y-4">
            {[
              { label: "Full Name", value: user.name || "—" },
              { label: "Email Address", value: user.email || "—" },
              { label: "Member Since", value: "2024" },
            ].map(({ label, value }) => (
              <div key={label} className="flex justify-between items-center py-3 border-b border-cream-dark last:border-0">
                <span className="text-sm text-bark-light">{label}</span>
                <span className="text-sm font-medium text-bark">{value}</span>
              </div>
            ))}
          </div>
          <div className="mt-6 p-4 bg-sage/5 rounded-xl border border-sage/20">
            <div className="flex items-center gap-2 mb-1">
              <Sparkles className="w-4 h-4 text-sage" />
              <p className="text-sm font-medium text-bark">Skin Quiz</p>
            </div>
            <p className="text-xs text-bark-light mb-3">Get personalised product recommendations based on your skin type.</p>
            <Link href="/quiz" className="text-xs font-semibold text-sage hover:underline">Take the quiz →</Link>
          </div>
        </div>
      )}
    </div>
  );
}
