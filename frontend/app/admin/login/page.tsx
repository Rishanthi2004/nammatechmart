"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  Eye,
  EyeOff,
  Lock,
  Mail,
  ShieldCheck,
  ArrowRight,
  ArrowLeft,
  Info,
} from "lucide-react";
import { useAdmin } from "@/components/admin/AdminContext";

export default function AdminLoginPage() {
  const [email, setEmail] = useState("admin@nammatechmart.com");
  const [password, setPassword] = useState("Demo@2026");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [showForgotInfo, setShowForgotInfo] = useState(false);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const router = useRouter();
  const { loginWithCredentials } = useAdmin();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!email.trim() || !password.trim()) {
      setError("Please enter both email address and password.");
      return;
    }

    setIsSubmitting(true);
    try {
      const result = await loginWithCredentials(
        email.trim(),
        password,
        rememberMe
      );
      if (!result.ok) {
        setError(result.error ?? "Sign in failed.");
        return;
      }
      router.push("/admin/dashboard");
    } finally {
      setIsSubmitting(false);
    }
  };

  const fillDemo = () => {
    setEmail("admin@nammatechmart.com");
    setPassword("Demo@2026");
    setError("");
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col justify-center py-10 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-md space-y-6">
        {/* Back to storefront */}
        <div className="flex justify-center">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-neutral-500 hover:text-[#3B6486] transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Return to Customer Website</span>
          </Link>
        </div>

        {/* Clean White & Orange Login Card */}
        <div className="rounded-3xl border border-neutral-200 bg-white p-7 sm:p-9 shadow-xl space-y-6">
          <div className="h-1.5 w-16 rounded-full bg-[#3B6486] mx-auto" />

          {/* Official Logo */}
          <div className="text-center space-y-2">
            <div className="inline-block">
              <Image
                src="/images/namma-tech-mart-logo-cropped.png"
                alt="NAMMA TECH MART"
                width={180}
                height={78}
                priority
                className="h-14 w-auto object-contain mx-auto"
              />
            </div>
            <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#1E293B] pt-1">
              Admin Portal Sign In
            </h1>
            <p className="text-xs sm:text-sm text-neutral-500">
              Manage catalogue, internal pricing, live offers, inventory &amp;
              WhatsApp settings.
            </p>
          </div>

          {/* PostgreSQL API + Seeded Credentials Box */}
          <div className="rounded-2xl border border-[#3B6486]/40 bg-[#3B6486]/10 p-4 space-y-2">
            <div className="flex items-start gap-2.5">
              <ShieldCheck className="h-4 w-4 text-[#3B6486] shrink-0 mt-0.5" />
              <div className="text-xs text-[#1E293B] space-y-1">
                <p className="font-extrabold uppercase tracking-wider text-[#2D4F6C]">
                  PostgreSQL JWT Auth (With Offline Demo Fallback)
                </p>
                <p className="text-neutral-700 leading-relaxed">
                  Authenticates against{" "}
                  <span className="font-mono font-semibold">
                    /api/admin/auth/login
                  </span>{" "}
                  using bcrypt + JWT. If PostgreSQL is offline, seeded demo
                  credentials still open local preview mode.
                </p>
              </div>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-[#3B6486]/20 text-[11px]">
              <span className="font-mono text-neutral-700">
                admin@nammatechmart.com / Demo@2026
              </span>
              <button
                type="button"
                onClick={fillDemo}
                className="font-bold text-[#3B6486] hover:underline cursor-pointer"
              >
                Use Seeded Credentials
              </button>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="admin-email"
                className="block text-xs font-bold uppercase tracking-wider text-neutral-500 mb-1.5"
              >
                Email Address
              </label>
              <div className="relative">
                <Mail className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-400" />
                <input
                  id="admin-email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@nammatechmart.com"
                  className="w-full h-11 rounded-xl border border-neutral-200 bg-[#F8FAFC] pl-10 pr-4 text-sm text-[#1E293B] focus:border-[#3B6486] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#3B6486]/20"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="block text-xs font-bold uppercase tracking-wider text-neutral-500 mb-1.5"
              >
                Password
              </label>
              <div className="relative">
                <Lock className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-400" />
                <input
                  id="admin-password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter password"
                  className="w-full h-11 rounded-xl border border-neutral-200 bg-[#F8FAFC] pl-10 pr-11 text-sm text-[#1E293B] focus:border-[#3B6486] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#3B6486]/20"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-neutral-400 hover:text-[#1E293B] cursor-pointer"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between text-xs pt-0.5">
              <label className="inline-flex items-center gap-2 text-neutral-600 font-medium cursor-pointer">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="h-4 w-4 rounded border-neutral-300 accent-[#3B6486]"
                />
                <span>Remember me</span>
              </label>

              <button
                type="button"
                onClick={() => setShowForgotInfo((prev) => !prev)}
                className="font-bold text-[#3B6486] hover:underline cursor-pointer"
              >
                Forgot password?
              </button>
            </div>

            {showForgotInfo && (
              <div className="flex items-start gap-2 rounded-xl border border-neutral-200 bg-[#F8FAFC] p-3 text-xs text-neutral-600">
                <Info className="h-4 w-4 text-[#3B6486] shrink-0 mt-0.5" />
                <span>
                  Super Admins can reset staff passwords inside{" "}
                  <strong>Admin Users</strong>, or sign in with{" "}
                  <strong>admin@nammatechmart.com</strong> /{" "}
                  <strong>Demo@2026</strong>.
                </span>
              </div>
            )}

            {error && (
              <p className="rounded-xl bg-red-50 border border-red-200 px-3.5 py-2.5 text-xs font-semibold text-red-700">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#3B6486] px-6 py-3.5 text-sm font-extrabold text-white shadow-lg shadow-[#3B6486]/25 hover:bg-[#2D4F6C] active:scale-[0.99] disabled:opacity-60 transition-all cursor-pointer"
            >
              <span>{isSubmitting ? "Signing In..." : "Sign In to Admin"}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
