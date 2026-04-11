"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";
import Image from "next/image";

export default function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const [toast, setToast] = useState<{
    type: "error" | "success";
    message: string;
  } | null>(null);

  const router = useRouter();

  // 🔔 SHOW NOTIFICATION
  const notify = (type: "error" | "success", message: string) => {
    setToast({ type, message });

    setTimeout(() => {
      setToast(null);
    }, 3000);
  };

  const login = async () => {
    if (!email || !password) {
      notify("error", "⚠️ Please fill in all fields");
      return;
    }

    setLoading(true);

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    setLoading(false);

    if (error) {
      notify("error", "❌ Invalid login credentials");
      return;
    }

    notify("success", "✅ Login successful!");

    setTimeout(() => {
      router.push("/admin");
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-[#fffaf5] flex items-center justify-center px-6">

      {/* 🔔 TOAST NOTIFICATION */}
      {toast && (
        <div
          className={`fixed top-5 right-5 px-4 py-3 rounded-xl shadow-lg text-white z-50 transition
          ${toast.type === "success" ? "bg-green-500" : "bg-red-500"}
          `}
        >
          {toast.message}
        </div>
      )}

      {/* CARD */}
      <div className="bg-white w-full max-w-md rounded-3xl shadow-xl border border-pink-100 p-8">

        {/* LOGO */}
        <div className="text-center mb-6">

          <Image
            src="/logo.png"
            alt="Tjips & Tjoklits"
            width={120}
            height={120}
            className="mx-auto object-contain"
          />

          <h1 className="text-2xl font-bold text-gray-800 mt-3">
            Tjips & Tjoklits
          </h1>

          <p className="text-xs text-pink-500 mt-1">
            Luxury Cakes • Belgian Chocolates • Baking Studio
          </p>

          <p className="text-sm text-gray-500 mt-3">
            Admin Dashboard Access
          </p>
        </div>

        {/* FORM */}
        <div className="space-y-4">

          <input
            type="email"
            placeholder="Admin Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border border-pink-100 p-3 rounded-xl focus:ring-2 focus:ring-pink-300"
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full border border-pink-100 p-3 rounded-xl focus:ring-2 focus:ring-pink-300"
          />

          <button
            onClick={login}
            disabled={loading}
            className="w-full bg-pink-500 hover:bg-pink-600 text-white py-3 rounded-xl font-semibold transition"
          >
            {loading ? "Signing in..." : "Login to Dashboard"}
          </button>

        </div>

        {/* FOOTER */}
        <div className="text-center mt-6">

          <p className="text-xs text-gray-400">
            Secure Supabase Authentication
          </p>

          <a
            href="/"
            className="block mt-3 text-sm text-pink-500 hover:underline"
          >
            ← Back to Website
          </a>

        </div>

      </div>

    </div>
  );
}
 