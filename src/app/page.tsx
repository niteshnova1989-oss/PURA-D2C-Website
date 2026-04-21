import Link from "next/link";
import { ArrowRight, Leaf, Sparkles, ShieldCheck } from "lucide-react";

const featured = [
  { name: "Barrier Repair Moisturiser", slug: "barrier-repair-moisturiser", price: 1099, tag: "Best Seller", emoji: "🧴" },
  { name: "Rose Petal Toner", slug: "rose-petal-toner", price: 699, tag: "Fan Favourite", emoji: "🌹" },
  { name: "Vitamin C Brightening Serum", slug: "vitamin-c-brightening-serum", price: 1299, tag: "New", emoji: "✨" },
  { name: "Rosehip Facial Oil", slug: "rosehip-facial-oil", price: 1199, tag: "Top Rated", emoji: "🌸" },
];

const values = [
  { icon: <Leaf className="w-6 h-6 text-sage" />, title: "100% Plant-Based", desc: "Every ingredient is sourced from nature — no synthetics, ever." },
  { icon: <ShieldCheck className="w-6 h-6 text-sage" />, title: "Dermatologist Tested", desc: "Clinically validated formulas safe for all skin types." },
  { icon: <Sparkles className="w-6 h-6 text-sage" />, title: "Clean & Conscious", desc: "No parabens, sulfates or silicones. Cruelty-free certified." },
];

export default function HomePage() {
  return (
    <>
      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section className="bg-cream-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32 flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1 text-center md:text-left">
            <p className="text-sage text-sm font-semibold uppercase tracking-widest mb-4">Pure · Organic · Conscious</p>
            <h1 className="text-5xl md:text-6xl font-serif font-semibold text-bark leading-tight mb-6">
              Skincare as<br />
              <em className="not-italic text-clay">nature intended</em>
            </h1>
            <p className="text-bark-light text-lg leading-relaxed mb-8 max-w-md mx-auto md:mx-0">
              Discover plant-powered formulas crafted for your unique skin. No fillers, no compromise — just pure results.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <Link
                href="/products"
                className="inline-flex items-center justify-center gap-2 bg-sage text-white px-8 py-3.5 rounded-full font-medium text-sm hover:bg-sage-dark transition-colors"
              >
                Shop All Products <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/quiz"
                className="inline-flex items-center justify-center gap-2 border border-bark text-bark px-8 py-3.5 rounded-full font-medium text-sm hover:bg-bark hover:text-cream transition-colors"
              >
                Take the Skin Quiz
              </Link>
            </div>
          </div>
          {/* Hero visual placeholder */}
          <div className="flex-1 flex items-center justify-center">
            <div className="w-72 h-72 md:w-96 md:h-96 rounded-full bg-blush flex items-center justify-center text-8xl shadow-card">
              🌿
            </div>
          </div>
        </div>
      </section>

      {/* ── Values ───────────────────────────────────────────────────────── */}
      <section className="bg-cream border-y border-cream-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((v) => (
              <div key={v.title} className="flex items-start gap-4">
                <div className="flex-shrink-0 bg-blush rounded-xl p-3">{v.icon}</div>
                <div>
                  <h3 className="font-serif font-semibold text-bark mb-1">{v.title}</h3>
                  <p className="text-bark-light text-sm leading-relaxed">{v.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Featured Products ─────────────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-sage text-xs font-semibold uppercase tracking-widest mb-2">Handpicked for You</p>
            <h2 className="font-serif text-3xl md:text-4xl font-semibold text-bark">Bestsellers</h2>
          </div>
          <Link href="/products" className="hidden md:flex items-center gap-1 text-sm font-medium text-sage hover:text-sage-dark transition-colors">
            View all <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          {featured.map((p) => (
            <Link
              key={p.slug}
              href={`/products/${p.slug}`}
              className="group bg-white rounded-2xl overflow-hidden shadow-soft hover:shadow-hover transition-shadow"
            >
              <div className="aspect-square bg-blush flex items-center justify-center text-6xl group-hover:scale-105 transition-transform duration-300">
                {p.emoji}
              </div>
              <div className="p-4">
                <span className="inline-block text-[10px] font-semibold uppercase tracking-widest text-sage mb-2 bg-sage/10 px-2 py-0.5 rounded-full">
                  {p.tag}
                </span>
                <h3 className="font-serif text-sm font-semibold text-bark leading-snug mb-2 line-clamp-2">
                  {p.name}
                </h3>
                <p className="text-sage font-semibold text-sm">₹{p.price.toLocaleString("en-IN")}</p>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-8 flex justify-center md:hidden">
          <Link href="/products" className="inline-flex items-center gap-2 text-sm font-medium text-sage hover:text-sage-dark">
            View all products <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* ── Skin Quiz CTA ─────────────────────────────────────────────────── */}
      <section className="bg-sage">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
          <p className="text-sage-light text-xs font-semibold uppercase tracking-widest mb-3">Personalised Routine</p>
          <h2 className="font-serif text-3xl md:text-4xl font-semibold text-white mb-4">
            Not sure where to start?
          </h2>
          <p className="text-white/80 text-lg mb-8 max-w-md mx-auto">
            Take our 2-minute skin quiz and get a routine built just for you — powered by AI.
          </p>
          <Link
            href="/quiz"
            className="inline-flex items-center gap-2 bg-white text-sage px-8 py-3.5 rounded-full font-semibold text-sm hover:bg-cream transition-colors"
          >
            <Sparkles className="w-4 h-4" /> Start the Quiz
          </Link>
        </div>
      </section>
    </>
  );
}
