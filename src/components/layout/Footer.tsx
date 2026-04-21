import Link from "next/link";
import { Leaf } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-bark text-blush mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 font-serif text-xl font-semibold text-cream mb-3">
              <Leaf className="w-4 h-4 text-sage-light" strokeWidth={1.5} />
              PURA
            </div>
            <p className="text-sm text-blush/70 leading-relaxed max-w-xs">
              Pure, plant-based skincare formulated for your unique skin. Clean ingredients. Conscious beauty.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest text-sage-light mb-4">Explore</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/products" className="text-blush/70 hover:text-cream transition-colors">All Products</Link></li>
              <li><Link href="/quiz" className="text-blush/70 hover:text-cream transition-colors">Skin Quiz</Link></li>
              <li><Link href="/account" className="text-blush/70 hover:text-cream transition-colors">My Account</Link></li>
              <li><Link href="/orders" className="text-blush/70 hover:text-cream transition-colors">Orders</Link></li>
            </ul>
          </div>

          {/* Info */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest text-sage-light mb-4">Info</h4>
            <ul className="space-y-2 text-sm text-blush/70">
              <li>100% Vegan & Cruelty-Free</li>
              <li>No parabens, sulfates, silicones</li>
              <li>Dermatologist tested</li>
              <li className="pt-2">
                <a href="mailto:hello@pura.in" className="hover:text-cream transition-colors">
                  hello@pura.in
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-bark-light/30 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-blush/40">
          <span>© {new Date().getFullYear()} PURA Skincare. All rights reserved.</span>
          <span>Made with 🌿 for your skin</span>
        </div>
      </div>
    </footer>
  );
}
