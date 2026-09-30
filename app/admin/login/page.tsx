"use client";

// app/admin/login/page.tsx

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { FaSpinner, FaLock, FaUser } from "react-icons/fa";

export default function AdminLoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading]   = useState(false);
  const [error, setError]       = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method:  "POST",
        headers: { "Content-Type": "application/json" },
        body:    JSON.stringify({ username, password }),
      });
      const data = await res.json();
      if (!res.ok) { setError(data.error ?? "Login gagal."); return; }
      router.push("/admin");
      router.refresh();
    } catch {
      setError("Terjadi kesalahan. Silakan coba lagi.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="relative min-h-screen flex items-center justify-center px-4 overflow-hidden"
      style={{ background: "var(--gradient-dark)" }}
    >
      {/* Ornamen blur — warna mengikuti tema */}
      <div
        className="absolute -top-32 -left-32 w-96 h-96 rounded-full blur-3xl pointer-events-none"
        style={{ background: "rgba(var(--rgb-primary), 0.10)" }}
      />
      <div
        className="absolute -bottom-32 -right-32 w-96 h-96 rounded-full blur-3xl pointer-events-none"
        style={{ background: "rgba(var(--rgb-primary), 0.10)" }}
      />
      {/* Dot pattern */}
      <div
        className="absolute inset-0 opacity-5 pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(circle, var(--color-primary-light) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="relative w-full max-w-sm"
      >
        {/* Card */}
        <div
          className="p-8 rounded-3xl"
          style={{
            background: "rgba(255,255,255,0.97)",
            border: "1px solid rgba(var(--rgb-primary), 0.20)",
            boxShadow: "0 8px 48px rgba(var(--rgb-dark), 0.4)",
          }}
        >
          {/* Header */}
          <div className="text-center mb-8">
            <div
              className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4"
              style={{
                background: "var(--gradient-primary)",
                boxShadow: "0 4px 16px var(--color-glow)",
              }}
            >
              <FaLock className="text-white text-xl" />
            </div>
            <p className="font-script text-2xl mb-1" style={{ color: "var(--color-dark-mid)" }}>
              Admin Panel
            </p>
            <p className="font-sans text-gray-400 text-xs tracking-[0.3em] uppercase">
              Wedding Dashboard
            </p>
            <div className="flex items-center justify-center gap-2 mt-3">
              <div className="h-px w-10" style={{ background: "rgba(var(--rgb-primary), 0.30)" }} />
              <span className="text-xs" style={{ color: "rgba(var(--rgb-primary), 0.60)" }}>✦</span>
              <div className="h-px w-10" style={{ background: "rgba(var(--rgb-primary), 0.30)" }} />
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Username */}
            <div className="relative">
              <FaUser
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sm"
                style={{ color: "rgba(var(--rgb-primary), 0.60)" }}
              />
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Username"
                required
                autoComplete="username"
                className="w-full pl-10 pr-4 py-3 font-sans text-sm text-gray-700 bg-white focus:outline-none rounded-xl transition-all duration-200"
                style={{ border: "1.5px solid rgba(var(--rgb-primary), 0.20)" }}
                onFocus={(e) => {
                  e.target.style.borderColor = "var(--color-primary)";
                  e.target.style.boxShadow = "0 0 0 3px var(--color-glow-soft)";
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = "rgba(var(--rgb-primary), 0.20)";
                  e.target.style.boxShadow = "none";
                }}
              />
            </div>

            {/* Password */}
            <div className="relative">
              <FaLock
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sm"
                style={{ color: "rgba(var(--rgb-primary), 0.60)" }}
              />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
                required
                autoComplete="current-password"
                className="w-full pl-10 pr-4 py-3 font-sans text-sm text-gray-700 bg-white focus:outline-none rounded-xl transition-all duration-200"
                style={{ border: "1.5px solid rgba(var(--rgb-primary), 0.20)" }}
                onFocus={(e) => {
                  e.target.style.borderColor = "var(--color-primary)";
                  e.target.style.boxShadow = "0 0 0 3px var(--color-glow-soft)";
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = "rgba(var(--rgb-primary), 0.20)";
                  e.target.style.boxShadow = "none";
                }}
              />
            </div>

            {/* Error */}
            {error && (
              <p
                className="font-sans text-sm text-red-600 text-center py-2 rounded-xl"
                style={{ background: "rgba(220,38,38,0.06)", border: "1px solid rgba(220,38,38,0.2)" }}
              >
                ⚠ {error}
              </p>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 py-3 font-sans text-sm font-semibold tracking-wide text-white rounded-full transition-all duration-200 disabled:opacity-60 mt-2 active:scale-95"
              style={{
                background: "var(--gradient-primary)",
                boxShadow: "0 4px 20px var(--color-glow)",
              }}
            >
              {loading ? <FaSpinner className="animate-spin" /> : <FaLock className="text-xs" />}
              {loading ? "Masuk..." : "Masuk"}
            </button>
          </form>
        </div>
      </motion.div>
    </div>
  );
}
