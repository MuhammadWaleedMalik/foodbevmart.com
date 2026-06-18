"use client";

import { useState } from "react";

export default function RequestDemoPage() {
  const [accountType, setAccountType] = useState<"buyer" | "supplier">("buyer");
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    console.log("Demo request submitted:", { accountType, email });
    setLoading(false);
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-white font-sans relative overflow-hidden">
      {/* Wave backgrounds */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <svg className="absolute top-0 left-0 w-full h-auto" viewBox="0 0 855 150" preserveAspectRatio="none">
          <path fill="#A7C4FF" d="M0 0 L50 0 L0 50 Z M550 0 C670 20,770 20,855 30 L855 0 Z" />
        </svg>
        <svg className="absolute bottom-0 left-0 w-full" viewBox="0 0 855 145" preserveAspectRatio="none">
          <path fill="#A7C4FF" d="M0,40 C150,0 300,120 428,120 C570,120 720,0 855,40 L855,177 L0,177 Z" />
          <path fill="#0063FF" d="M0,100 C150,50 260,160 365,200 C530,260 690,50 855,100 L855,177 L0,177 Z" />
        </svg>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 py-12 md:py-16">
        <div className="flex flex-col lg:flex-row gap-10 lg:gap-16">
          {/* Left Column: Form */}
          <div className="flex-1">
            <h1 className="text-4xl md:text-5xl font-bold text-[#02082E] text-center lg:text-left mb-8">
              Create an account
            </h1>

            {!submitted ? (
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Account Type Toggle */}
                <div className="relative bg-[#F0F4FF] rounded-2xl p-1 flex">
                  <div
                    className={`absolute top-1 bottom-1 w-1/2 rounded-2xl bg-[#0063FF] transition-transform duration-300 ${
                      accountType === "buyer" ? "translate-x-0" : "translate-x-full"
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => setAccountType("buyer")}
                    className={`relative z-10 w-1/2 py-3 text-center font-medium rounded-2xl transition-colors ${
                      accountType === "buyer" ? "text-white" : "text-[#0063FF]"
                    }`}
                  >
                    Buyer account
                  </button>
                  <button
                    type="button"
                    onClick={() => setAccountType("supplier")}
                    className={`relative z-10 w-1/2 py-3 text-center font-medium rounded-2xl transition-colors ${
                      accountType === "supplier" ? "text-white" : "text-[#0063FF]"
                    }`}
                  >
                    Supplier account
                  </button>
                </div>

                {/* Email Input */}
                <div>
                  <label className="block text-lg font-medium text-[#02082E] mb-2">
                    Company Email <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-5 py-4 border border-[#A7C4FF] rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-[#0063FF] focus:border-transparent text-base"
                    placeholder="you@company.com"
                  />
                </div>

                {/* Continue Button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-[#A7C4FF] hover:bg-[#0063FF] text-white font-medium text-xl py-4 rounded-2xl transition-colors disabled:opacity-50"
                >
                  {loading ? "Processing..." : "Continue"}
                </button>

                {/* Sign in link */}
                <p className="text-center text-lg text-black">
                  Do you have an account?{" "}
                  <a href="/login" className="font-bold underline text-[#02082E] hover:text-[#0063FF]">
                    Sign in to your account
                  </a>
                </p>
              </form>
            ) : (
              <div className="bg-green-50 border border-green-200 rounded-2xl p-8 text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-2">Request received!</h3>
                <p className="text-gray-600">
                  Thank you for your interest. Our team will review your request and get back to you with a demo shortly.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-6 text-[#0063FF] font-medium hover:underline"
                >
                  ← Back to form
                </button>
              </div>
            )}
          </div>

          {/* Right Column: Benefits */}
          <div className="flex-1">
            <div className="border border-[#A7C4FF] rounded-2xl p-6 md:p-8 bg-white shadow-sm">
              <h2 className="text-3xl md:text-4xl font-bold text-[#02082E] mb-6">
                Supplier discovery, simplified.
              </h2>
              <ul className="space-y-5">
                <li className="flex items-start gap-4">
                  <svg className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-lg text-gray-800">Reach 150,000+ verified suppliers in seconds</span>
                </li>
                <li className="flex items-start gap-4">
                  <svg className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-lg text-gray-800">Get tailored matches based on your exact needs</span>
                </li>
                <li className="flex items-start gap-4">
                  <svg className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-lg text-gray-800">Let AI match suppliers to your exact needs</span>
                </li>
                <li className="flex items-start gap-4">
                  <svg className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-lg text-gray-800">See which suppliers work with top retailers</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}