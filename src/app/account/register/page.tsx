"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import Link from "next/link";
import { Eye, EyeOff, Leaf } from "lucide-react";

export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(""); setLoading(true);
    const res = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    const json = await res.json();
    if (!json.success) { setError(json.error || "Registration failed"); setLoading(false); return; }
    // Auto sign-in after register
    await signIn("credentials", { email: form.email, password: form.password, redirect: false });
    router.push("/account");
    router.refresh();
  }

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-card p-8 md:p-10">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-2 font-serif text-2xl font-semibold text-bark mb-2">
            <Leaf className="w-5 h-5 text-sage" />PURA
          </div>
          <h1 className="font-serif text-2xl font-semibold text-bark">Create your account</h1>
          <p className="text-bark-light text-sm mt-1">Start your skincare journey</p>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 text-sm px-4 py-3 rounded-xl mb-5">{error}</div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-bark mb-1.5">Full Name</label>
            <input
              type="text" required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full border border-cream-dark rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-sage bg-cream/50"
              placeholder="Priya Sharma"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-bark mb-1.5">Email</label>
            <input
              type="email" required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full border border-cream-dark rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-sage bg-cream/50"
              placeholder="you@example.com"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-bark mb-1.5">Password</label>
            <div className="relative">
              <input
                type={showPw ? "text" : "password"} required minLength={6}
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                className="w-full border border-cream-dark rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-sage bg-cream/50 pr-10"
                placeholder="Min. 6 characters"
              />
              <button type="button" onClick={() => setShowPw(!showPw)} className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-500">
                {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>
          <button
            type="submit" disabled={loading}
            className="w-full bg-sage text-white py-3 rounded-full font-medium text-sm hover:bg-sage-dark transition-colors disabled:opacity-60 mt-2"
          >
            {loading ? "Creating account…" : "Create Account"}
          </button>
        </form>

        <p className="text-center text-sm text-bark-light mt-6">
          Already have an account?{" "}
          <Link href="/account/login" className="text-sage font-medium hover:underline">Sign in</Link>
        </p>
      </div>
    </div>
  );
}
