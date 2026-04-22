"use client";

import { useEffect, useState, useCallback, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Search, SlidersHorizontal, X } from "lucide-react";
import ProductCard from "@/components/product/ProductCard";
import type { Product } from "@/types";

const CATEGORIES = ["all", "cleanser", "toner", "serum", "moisturizer", "mask", "oil"];
const SKIN_TYPES = ["oily", "dry", "combination", "sensitive", "normal"];
const CONCERNS = ["acne", "aging", "hyperpigmentation", "dryness", "sensitivity", "brightening", "pores"];
const SORT_OPTIONS = [
  { value: "rating", label: "Top Rated" },
  { value: "newest", label: "Newest" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
];

function ProductsCatalog() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [total, setTotal] = useState(0);
  const [pages, setPages] = useState(1);
  const [showFilters, setShowFilters] = useState(false);

  const category = searchParams.get("category") || "all";
  const skinType = searchParams.get("skinType") || "";
  const concern = searchParams.get("concern") || "";
  const sort = searchParams.get("sort") || "rating";
  const page = parseInt(searchParams.get("page") || "1");
  const search = searchParams.get("search") || "";

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    const params = new URLSearchParams();
    if (category && category !== "all") params.set("category", category);
    if (skinType) params.set("skinType", skinType);
    if (concern) params.set("concern", concern);
    if (sort) params.set("sort", sort);
    if (page > 1) params.set("page", String(page));
    if (search) params.set("search", search);

    const res = await fetch(`/api/products?${params}`);
    const json = await res.json();
    setProducts(json.data || []);
    setTotal(json.pagination?.total || 0);
    setPages(json.pagination?.pages || 1);
    setLoading(false);
  }, [category, skinType, concern, sort, page, search]);

  useEffect(() => { fetchProducts(); }, [fetchProducts]);

  function setParam(key: string, value: string) {
    const p = new URLSearchParams(searchParams.toString());
    if (value) p.set(key, value); else p.delete(key);
    p.delete("page");
    router.push(`/products?${p}`);
  }

  function clearFilters() {
    router.push("/products");
  }

  const hasFilters = category !== "all" || skinType || concern || search;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <h1 className="font-serif text-3xl md:text-4xl font-semibold text-bark">
            {category === "bestsellers" ? "Best Sellers" : category !== "all" ? category.charAt(0).toUpperCase() + category.slice(1) + "s" : "All Products"}
          </h1>
          {!loading && <p className="text-bark-light text-sm mt-1">{total} products</p>}
        </div>
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-500" />
            <input
              type="text"
              placeholder="Search products…"
              value={search}
              onChange={(e) => setParam("search", e.target.value)}
              className="pl-9 pr-4 py-2 text-sm border border-cream-dark rounded-full bg-white focus:outline-none focus:border-sage w-52"
            />
          </div>
          <select
            value={sort}
            onChange={(e) => setParam("sort", e.target.value)}
            className="text-sm border border-cream-dark rounded-full px-4 py-2 bg-white focus:outline-none focus:border-sage"
          >
            {SORT_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center gap-2 text-sm border border-cream-dark rounded-full px-4 py-2 bg-white hover:border-sage transition-colors"
          >
            <SlidersHorizontal className="w-4 h-4" /> Filters
          </button>
        </div>
      </div>

      {/* Category pills */}
      <div className="flex flex-wrap gap-2 mb-6">
        {CATEGORIES.map((c) => (
          <button
            key={c}
            onClick={() => setParam("category", c === "all" ? "" : c)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium capitalize transition-colors ${
              category === c || (c === "all" && category === "all")
                ? "bg-sage text-white"
                : "bg-white text-bark-light border border-cream-dark hover:border-sage"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      {/* Filter panel */}
      {showFilters && (
        <div className="bg-white rounded-2xl p-6 mb-6 shadow-soft border border-cream-dark grid grid-cols-2 md:grid-cols-4 gap-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-bark mb-3">Skin Type</p>
            <div className="space-y-2">
              {SKIN_TYPES.map((s) => (
                <label key={s} className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="skinType"
                    checked={skinType === s}
                    onChange={() => setParam("skinType", skinType === s ? "" : s)}
                    className="accent-sage"
                  />
                  <span className="text-sm capitalize text-bark-light">{s}</span>
                </label>
              ))}
            </div>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-bark mb-3">Concern</p>
            <div className="space-y-2">
              {CONCERNS.map((c) => (
                <label key={c} className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="concern"
                    checked={concern === c}
                    onChange={() => setParam("concern", concern === c ? "" : c)}
                    className="accent-sage"
                  />
                  <span className="text-sm capitalize text-bark-light">{c}</span>
                </label>
              ))}
            </div>
          </div>
          <div className="col-span-2 md:col-span-2 flex items-end justify-end">
            {hasFilters && (
              <button onClick={clearFilters} className="flex items-center gap-1 text-sm text-clay hover:text-clay-light transition-colors">
                <X className="w-4 h-4" /> Clear all filters
              </button>
            )}
          </div>
        </div>
      )}

      {/* Grid */}
      {loading ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="bg-white rounded-2xl overflow-hidden shadow-soft animate-pulse">
              <div className="aspect-square bg-blush/50" />
              <div className="p-4 space-y-2">
                <div className="h-3 bg-cream-dark rounded w-1/3" />
                <div className="h-4 bg-cream-dark rounded w-3/4" />
                <div className="h-3 bg-cream-dark rounded w-1/2" />
              </div>
            </div>
          ))}
        </div>
      ) : products.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-4xl mb-4">🌿</p>
          <p className="text-bark-light">No products match your filters.</p>
          <button onClick={clearFilters} className="mt-4 text-sage underline text-sm">Clear filters</button>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {products.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      )}

      {/* Pagination */}
      {pages > 1 && (
        <div className="flex justify-center gap-2 mt-10">
          {Array.from({ length: pages }).map((_, i) => (
            <button
              key={i}
              onClick={() => setParam("page", String(i + 1))}
              className={`w-9 h-9 rounded-full text-sm font-medium transition-colors ${
                page === i + 1 ? "bg-sage text-white" : "bg-white border border-cream-dark text-bark-light hover:border-sage"
              }`}
            >
              {i + 1}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default function ProductsPage() {
  return (
    <Suspense>
      <ProductsCatalog />
    </Suspense>
  );
}
