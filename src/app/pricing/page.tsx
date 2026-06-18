// src/app/pricing/page.tsx
"use client";

import { useRouter } from "next/navigation";
import { FaCheck, FaCrown, FaStar, FaUserPlus } from "react-icons/fa";
import { useAuth, useToast } from "@/context/AppContext";

export default function PricingPage() {
  const { user } = useAuth();
  const { showToast } = useToast();
  const router = useRouter();

  const handleSelectPackage = (packageName: string) => {
    if (!user) {
      showToast("Please log in to choose a pricing plan.", "info");
      router.push("/login");
      return;
    }

    if (user.role === "admin") {
      showToast("Administrators cannot purchase packages.", "error");
      return;
    }

    router.push(`/checkout?package=${packageName.toLowerCase()}`);
  };

  return (
    <div className="flex flex-col w-full min-h-screen bg-gray-50">
      {/* Header */}
      <section className="bg-[#060A5D] text-white py-20 text-center relative overflow-hidden">
        <div className="absolute top-[-50%] left-[-20%] w-[60%] h-[150%] bg-[#0166FF] rounded-full blur-[150px] opacity-35 pointer-events-none"></div>
        <div className="container mx-auto px-4 relative z-10">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black mb-6">Simple, Transparent Plans</h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">
            Choose the package that fits your sourcing or distribution scale. Upgrade, downgrade, or cancel at any time.
          </p>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-20 -mt-10">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid md:grid-cols-3 gap-8 items-stretch">
            
            {/* Basic Plan */}
            <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden flex flex-col h-full relative hover:-translate-y-2 transition-transform duration-300">
              <div className="p-8 flex-1">
                <div className="flex items-center justify-between mb-4">
                  <span className="inline-block px-3 py-1 rounded-full bg-blue-50 text-[#0166FF] font-bold text-xs">BASIC</span>
                  <FaUserPlus className="text-gray-300 text-lg" />
                </div>
                <h2 className="text-3xl font-extrabold text-[#060A5D] mb-1">Basic Plan</h2>
                <p className="text-gray-500 text-sm mb-6">Essential features for small businesses.</p>
                <div className="flex items-baseline gap-1 mb-6">
                  <span className="text-5xl font-black text-[#060A5D]">€29</span>
                  <span className="text-gray-500 text-sm font-medium">/ month</span>
                </div>
                <ul className="space-y-3">
                  {["Access to 500+ categories", "Up to 10 active RFQs", "Sofia AI helper responses", "Direct messaging with verified sellers", "Standard support"].map((feat, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-gray-700 text-sm">
                      <FaCheck className="text-[#0166FF] mt-1 flex-shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="p-8 bg-gray-50 border-t border-gray-100 mt-auto">
                <button
                  onClick={() => handleSelectPackage("basic")}
                  className="w-full py-3.5 text-center rounded-xl bg-[#060A5D] text-white font-bold hover:bg-[#0166FF] transition-colors cursor-pointer"
                >
                  Choose Basic Plan
                </button>
              </div>
            </div>

            {/* Standard Plan (Popular) */}
            <div className="bg-white rounded-3xl shadow-2xl border-2 border-[#0166FF] overflow-hidden flex flex-col h-full relative hover:-translate-y-2 transition-transform duration-300 transform scale-105 z-10">
              <div className="absolute top-0 right-0 bg-[#0166FF] text-white text-xs font-black px-4 py-1.5 rounded-bl-2xl">
                POPULAR
              </div>
              <div className="p-8 flex-1">
                <div className="flex items-center justify-between mb-4">
                  <span className="inline-block px-3 py-1 rounded-full bg-[#E3F0FF] text-[#0166FF] font-bold text-xs">STANDARD</span>
                  <FaStar className="text-[#0166FF] text-lg" />
                </div>
                <h2 className="text-3xl font-extrabold text-[#060A5D] mb-1">Standard Plan</h2>
                <p className="text-gray-500 text-sm mb-6">Best choice for growing distributors.</p>
                <div className="flex items-baseline gap-1 mb-6">
                  <span className="text-5xl font-black text-[#060A5D]">€99</span>
                  <span className="text-gray-500 text-sm font-medium">/ month</span>
                </div>
                <ul className="space-y-3">
                  {["Unlimited category access", "Up to 50 active RFQs", "Priority AI supplier matchmaking", "Full verified supplier profiles", "24/7 Priority support", "0% transaction commissions"].map((feat, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-gray-700 text-sm">
                      <FaCheck className="text-[#0166FF] mt-1 flex-shrink-0" />
                      <span className="font-semibold">{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="p-8 bg-blue-50/50 border-t border-blue-100 mt-auto">
                <button
                  onClick={() => handleSelectPackage("standard")}
                  className="w-full py-3.5 text-center rounded-xl bg-[#0166FF] text-white font-bold hover:bg-[#0052cc] shadow-lg shadow-[#0166FF]/20 transition-colors cursor-pointer"
                >
                  Choose Standard Plan
                </button>
              </div>
            </div>

            {/* Premium Plan */}
            <div className="bg-[#060A5D] text-white rounded-3xl shadow-xl overflow-hidden flex flex-col h-full relative hover:-translate-y-2 transition-transform duration-300">
              <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-[#0166FF] rounded-full blur-[80px] opacity-25 pointer-events-none"></div>
              <div className="p-8 flex-1 relative z-10">
                <div className="flex items-center justify-between mb-4">
                  <span className="inline-block px-3 py-1 rounded-full bg-white/10 text-white font-bold text-xs">PREMIUM</span>
                  <FaCrown className="text-yellow-400 text-lg" />
                </div>
                <h2 className="text-3xl font-extrabold mb-1">Premium Plan</h2>
                <p className="text-blue-200 text-sm mb-6">Designed for enterprise sourcing scale.</p>
                <div className="flex items-baseline gap-1 mb-6">
                  <span className="text-5xl font-black">€299</span>
                  <span className="text-blue-200 text-sm font-medium">/ month</span>
                </div>
                <ul className="space-y-3">
                  {["Unlimited RFQs and categories", "Sofia AI automated negotiations", "Dedicated accounts manager", "Custom supplier validation requests", "Custom contract templates", "White-glove logistical support"].map((feat, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-blue-100 text-sm">
                      <FaCheck className="text-blue-300 mt-1 flex-shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="p-8 bg-black/20 border-t border-white/10 mt-auto relative z-10">
                <button
                  onClick={() => handleSelectPackage("premium")}
                  className="w-full py-3.5 text-center rounded-xl bg-white text-[#060A5D] font-bold hover:bg-[#E3F0FF] transition-colors cursor-pointer"
                >
                  Choose Premium Plan
                </button>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-16 bg-white border-t border-gray-100">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <h2 className="text-3xl font-bold text-[#060A5D] mb-12">Frequently Asked Questions</h2>
          <div className="grid md:grid-cols-2 gap-8 text-left">
            <div className="p-6 bg-gray-50 rounded-2xl">
              <h4 className="font-bold text-[#060A5D] mb-2">Can I switch plans later?</h4>
              <p className="text-gray-600 text-sm">Yes, you can upgrade, downgrade, or cancel your subscription at any time. Any changes will take place in the next billing cycle.</p>
            </div>
            <div className="p-6 bg-gray-50 rounded-2xl">
              <h4 className="font-bold text-[#060A5D] mb-2">Is there a transaction commission?</h4>
              <p className="text-gray-600 text-sm">No, we do not charge commissions on orders placed through the platform. Your subscription price is the only thing you pay.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
