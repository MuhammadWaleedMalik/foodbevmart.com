// src/app/login/page.tsx
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FaEnvelope, FaLock, FaSpinner } from "react-icons/fa";
import { useAuth } from "@/context/AppContext";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { user, login } = useAuth();
  const router = useRouter();

  // Redirect if already logged in
  useEffect(() => {
    if (user) {
      if (user.role === "admin") {
        router.push("/admin/dashboard");
      } else {
        router.push("/");
      }
    }
  }, [user, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) return;

    setIsSubmitting(true);
    await login(email, password);
    setIsSubmitting(false);
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Side - Marketing/Visual */}
      <div className="hidden lg:flex lg:w-1/2 bg-[#060A5D] text-white p-12 flex-col justify-between relative overflow-hidden">
        {/* Abstract Background Shapes */}
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-[#0166FF] rounded-full blur-[120px] opacity-50"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] bg-[#0011FF] rounded-full blur-[100px] opacity-40"></div>
        
        <div className="relative z-10">
          <Link href="/" className="flex items-center gap-2">
            <div className="relative flex h-8 w-8 items-center justify-center">
              <div className="absolute left-0 top-0 h-4 w-8 bg-[#0166FF]"></div>
              <div className="absolute left-0 top-4 h-4 w-4 bg-white"></div>
            </div>
            <span className="text-[28px] font-bold tracking-tight text-white ml-1">Foodbevmart</span>
          </Link>
        </div>

        <div className="relative z-10 max-w-lg mt-20">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
            The smartest way to <span className="text-[#0166FF]">source wholesale</span> products.
          </h1>
          <p className="text-lg text-white/80 mb-10">
            Join thousands of buyers and suppliers transforming their procurement process with verified data, direct communication, and AI-powered matching.
          </p>

          {/* Testimonial snippet */}
          <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6 shadow-2xl">
            <div className="flex gap-1 mb-4 text-[#0166FF]">
              {[1, 2, 3, 4, 5].map((star) => (
                <svg key={star} className="w-5 h-5 fill-current" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <p className="italic text-white/90 mb-4">
              &quot;Foodbevmart cut our sourcing time by 80%. We found our perfect private label manufacturer in Europe within days instead of months.&quot;
            </p>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-[#0166FF] to-blue-300 flex items-center justify-center font-bold text-white">
                JM
              </div>
              <div>
                <p className="font-bold text-sm">Jonas Meynert</p>
                <p className="text-xs text-white/60">COO, Lanch</p>
              </div>
            </div>
          </div>
        </div>

        <div className="relative z-10 text-sm text-white/50 mt-10">
          © 2026 Foodbevmart. All rights reserved.
        </div>
      </div>

      {/* Right Side - Login Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-white relative">
        {/* Mobile Logo */}
        <div className="absolute top-8 left-8 lg:hidden">
          <Link href="/" className="flex items-center gap-2">
            <div className="relative flex h-8 w-8 items-center justify-center">
              <div className="absolute left-0 top-0 h-4 w-8 bg-[#0166FF]"></div>
              <div className="absolute left-0 top-4 h-4 w-4 bg-[#060A5D]"></div>
            </div>
            <span className="text-[24px] font-bold tracking-tight text-[#060A5D]">Foodbevmart</span>
          </Link>
        </div>

        <div className="w-full max-w-md mt-12 lg:mt-0">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-[#060A5D] mb-3">Welcome back</h2>
            <p className="text-gray-500">Log in to your account to continue sourcing.</p>
          </div>

          <div className="space-y-4">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Email Address</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <FaEnvelope className="text-gray-400" />
                  </div>
                  <input
                    type="email"
                    required
                    placeholder="name@company.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#0166FF]/20 focus:border-[#0166FF] outline-none transition-all text-gray-900"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Password</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <FaLock className="text-gray-400" />
                  </div>
                  <input
                    type="password"
                    required
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#0166FF]/20 focus:border-[#0166FF] outline-none transition-all text-gray-900"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <input
                    id="remember-me"
                    type="checkbox"
                    className="h-4 w-4 text-[#0166FF] focus:ring-[#0166FF] border-gray-300 rounded cursor-pointer"
                  />
                  <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-700 cursor-pointer">
                    Remember me
                  </label>
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full flex items-center justify-center gap-2 py-3.5 bg-[#0166FF] text-white rounded-xl font-bold shadow-lg shadow-[#0166FF]/30 hover:bg-[#0052cc] hover:-translate-y-0.5 disabled:hover:translate-y-0 disabled:bg-gray-400 disabled:shadow-none transition-all duration-200 cursor-pointer"
              >
                {isSubmitting ? (
                  <>
                    <FaSpinner className="animate-spin text-lg" />
                    Signing In...
                  </>
                ) : (
                  "Sign In"
                )}
              </button>
            </form>

            <p className="text-center text-sm text-gray-600 mt-8">
              Don&apos;t have an account?{" "}
              <Link href="/register" className="text-[#0166FF] font-bold hover:underline">
                Register now
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
