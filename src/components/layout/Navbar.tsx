"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ShoppingBag, User, Leaf, Menu, X } from "lucide-react";
import { useState } from "react";
import { useCartStore } from "@/lib/cart-store";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/products", label: "Shop" },
  { href: "/quiz", label: "Skin Quiz" },
  { href: "/products?category=bestsellers", label: "Best Sellers" },
];

export default function Navbar() {
  const pathname = usePathname();
  const itemCount = useCartStore((s) => s.itemCount());
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-cream/95 backdrop-blur-sm border-b border-cream-dark">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 font-serif text-2xl font-semibold text-bark tracking-wide">
          <Leaf className="w-5 h-5 text-sage" strokeWidth={1.5} />
          PURA
        </Link>

        {/* Desktop nav links */}
        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className={cn(
                  "text-sm font-medium transition-colors hover:text-sage",
                  pathname === link.href ? "text-sage" : "text-bark-light"
                )}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Desktop icons */}
        <div className="hidden md:flex items-center gap-4">
          <Link
            href="/account"
            className="text-bark-light hover:text-sage transition-colors"
            aria-label="Account"
          >
            <User className="w-5 h-5" strokeWidth={1.5} />
          </Link>
          <Link
            href="/cart"
            className="relative text-bark-light hover:text-sage transition-colors"
            aria-label="Cart"
          >
            <ShoppingBag className="w-5 h-5" strokeWidth={1.5} />
            {itemCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-clay text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                {itemCount > 9 ? "9+" : itemCount}
              </span>
            )}
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden text-bark"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-cream border-t border-cream-dark px-4 pb-4">
          <ul className="flex flex-col gap-4 pt-4">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="block text-sm font-medium text-bark-light hover:text-sage transition-colors"
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li className="border-t border-cream-dark pt-4 flex items-center gap-6">
              <Link href="/account" onClick={() => setMenuOpen(false)} className="flex items-center gap-2 text-sm text-bark-light hover:text-sage">
                <User className="w-4 h-4" /> Account
              </Link>
              <Link href="/cart" onClick={() => setMenuOpen(false)} className="flex items-center gap-2 text-sm text-bark-light hover:text-sage">
                <ShoppingBag className="w-4 h-4" /> Cart {itemCount > 0 && `(${itemCount})`}
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
