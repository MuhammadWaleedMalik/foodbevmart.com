// src/app/register/page.tsx
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FaEnvelope, FaLock, FaUser, FaBuilding, FaSpinner, FaFileAlt, FaBriefcase, FaCalendarAlt } from "react-icons/fa";
import { useAuth } from "@/context/AppContext";

export default function RegisterPage() {
  const { user, signup } = useAuth();
  const router = useRouter();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    fullName: "",
    description: "",
    experience: "",
    age: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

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

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.password || !formData.fullName || !formData.age) {
      return;
    }

    setIsSubmitting(true);
    await signup({
      ...formData,
      age: Number(formData.age),
    });
    setIsSubmitting(false);
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Side - Marketing/Visual */}
      <div className="hidden lg:flex lg:w-[40%] bg-[#E3F0FF] text-[#060A5D] p-12 flex-col justify-between relative overflow-hidden">
        {/* Abstract Background Shapes */}
        <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-white rounded-full blur-[100px] opacity-80"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[60%] h-[60%] bg-[#A7C4FF] rounded-full blur-[120px] opacity-40"></div>
        
        <div className="relative z-10">
          <Link href="/" className="flex items-center gap-2">
            <div className="relative flex h-8 w-8 items-center justify-center">
              <div className="absolute left-0 top-0 h-4 w-8 bg-[#0166FF]"></div>
              <div className="absolute left-0 top-4 h-4 w-4 bg-[#0011FF]"></div>
            </div>
            <span className="text-[28px] font-bold tracking-tight text-[#060A5D] ml-1">Foodbevmart</span>
          </Link>
        </div>

        <div className="relative z-10 max-w-lg mt-16">
          <h1 className="text-4xl font-bold mb-6 leading-tight">
            Start sourcing <br />
            <span className="text-[#0166FF]">smarter today.</span>
          </h1>
          
          <ul className="space-y-6 mt-10">
            <li className="flex gap-4">
              <div className="flex-shrink-0 w-12 h-12 rounded-2xl bg-white border border-[#A7C4FF] flex items-center justify-center text-[#0166FF] shadow-sm">
                <FaBuilding className="text-xl" />
              </div>
              <div>
                <h3 className="font-bold text-lg mb-1">Verified Network</h3>
                <p className="text-[#060A5D]/70 text-sm leading-relaxed">
                  Connect with thousands of vetted manufacturers and bulk buyers worldwide.
                </p>
              </div>
            </li>
            <li className="flex gap-4">
              <div className="flex-shrink-0 w-12 h-12 rounded-2xl bg-white border border-[#A7C4FF] flex items-center justify-center text-[#0166FF] shadow-sm">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <h3 className="font-bold text-lg mb-1">Better Pricing</h3>
                <p className="text-[#060A5D]/70 text-sm leading-relaxed">
                  Negotiate directly to secure the best wholesale deals and margins.
                </p>
              </div>
            </li>
          </ul>
        </div>

        <div className="relative z-10 text-sm text-[#060A5D]/50 mt-10">
          © 2026 Foodbevmart. All rights reserved.
        </div>
      </div>

      {/* Right Side - Register Form */}
      <div className="w-full lg:w-[60%] flex items-center justify-center p-8 bg-white relative overflow-y-auto">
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

        <div className="w-full max-w-xl mt-16 lg:mt-0 py-10">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-[#060A5D] mb-3">Create your account</h2>
            <p className="text-gray-500">Join the leading B2B food and beverage marketplace.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Username (Name)</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <FaUser className="text-gray-400" />
                  </div>
                  <input
                    type="text"
                    required
                    name="name"
                    placeholder="johndoe"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#0166FF]/20 focus:border-[#0166FF] outline-none transition-all text-gray-900"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Full Name</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <FaUser className="text-gray-400" />
                  </div>
                  <input
                    type="text"
                    required
                    name="fullName"
                    placeholder="John Doe"
                    value={formData.fullName}
                    onChange={handleChange}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#0166FF]/20 focus:border-[#0166FF] outline-none transition-all text-gray-900"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Work Email</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <FaEnvelope className="text-gray-400" />
                  </div>
                  <input
                    type="email"
                    required
                    name="email"
                    placeholder="john@company.com"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#0166FF]/20 focus:border-[#0166FF] outline-none transition-all text-gray-900"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Age</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <FaCalendarAlt className="text-gray-400" />
                  </div>
                  <input
                    type="number"
                    required
                    name="age"
                    placeholder="28"
                    value={formData.age}
                    onChange={handleChange}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#0166FF]/20 focus:border-[#0166FF] outline-none transition-all text-gray-900"
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Experience</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <FaBriefcase className="text-gray-400" />
                </div>
                <input
                  type="text"
                  name="experience"
                  placeholder="5 years in wholesale sourcing, logistics, F&B industry..."
                  value={formData.experience}
                  onChange={handleChange}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#0166FF]/20 focus:border-[#0166FF] outline-none transition-all text-gray-900"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Description (About you/business)</label>
              <div className="relative">
                <div className="absolute top-3 left-3 pointer-events-none">
                  <FaFileAlt className="text-gray-400" />
                </div>
                <textarea
                  name="description"
                  rows={3}
                  placeholder="Tell us about your procurement goals, companies you buy for, etc."
                  value={formData.description}
                  onChange={handleChange}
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
                  name="password"
                  placeholder="Create a strong password"
                  value={formData.password}
                  onChange={handleChange}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#0166FF]/20 focus:border-[#0166FF] outline-none transition-all text-gray-900"
                />
              </div>
            </div>

            <div className="flex items-start mt-4">
              <div className="flex items-center h-5">
                <input
                  id="terms"
                  type="checkbox"
                  required
                  className="w-4 h-4 border border-gray-300 rounded bg-gray-50 focus:ring-3 focus:ring-[#0166FF]/30 accent-[#0166FF] cursor-pointer"
                />
              </div>
              <label htmlFor="terms" className="ml-2 text-sm text-gray-600 cursor-pointer">
                By signing up, you agree to our{" "}
                <a href="#" className="text-[#0166FF] hover:underline font-semibold">
                  Terms of Service
                </a>{" "}
                and{" "}
                <a href="#" className="text-[#0166FF] hover:underline font-semibold">
                  Privacy Policy
                </a>
                .
              </label>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full flex items-center justify-center gap-2 py-3.5 mt-2 bg-[#0166FF] text-white rounded-xl font-bold shadow-lg shadow-[#0166FF]/30 hover:bg-[#0052cc] hover:-translate-y-0.5 disabled:hover:translate-y-0 disabled:bg-gray-400 disabled:shadow-none transition-all duration-200 cursor-pointer"
            >
              {isSubmitting ? (
                <>
                  <FaSpinner className="animate-spin text-lg" />
                  Creating Account...
                </>
              ) : (
                "Create Account"
              )}
            </button>
          </form>

          <p className="text-center text-sm text-gray-600 mt-8">
            Already have an account?{" "}
            <Link href="/login" className="text-[#0166FF] font-bold hover:underline">
              Log in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
