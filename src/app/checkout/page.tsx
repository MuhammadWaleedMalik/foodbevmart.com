// src/app/checkout/page.tsx
"use client";

import { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { FaCreditCard, FaLock, FaSpinner, FaCheckCircle, FaChevronLeft } from "react-icons/fa";
import Link from "next/link";
import { useAuth, useToast } from "@/context/AppContext";

function CheckoutContent() {
  const { user, refreshUser } = useAuth();
  const { showToast } = useToast();
  const router = useRouter();
  const searchParams = useSearchParams();

  // Selected package from query parameter
  const packageParam = searchParams.get("package") || "basic";
  const [selectedPackage, setSelectedPackage] = useState(packageParam);

  const [cardDetails, setCardDetails] = useState({
    cardName: "",
    cardNumber: "",
    cardExpiry: "",
    cardCvc: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Validate session
  useEffect(() => {
    if (!user) {
      showToast("Please log in to access checkout.", "info");
      router.push(`/login?redirect=/checkout?package=${packageParam}`);
    } else if (user.role === "admin") {
      showToast("Administrators cannot purchase packages.", "error");
      router.push("/admin/dashboard");
    }
  }, [user, router, packageParam, showToast]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let { name, value } = e.target;

    // Formatting rules for card inputs
    if (name === "cardNumber") {
      value = value
        .replace(/\s?/g, "")
        .replace(/(\d{4})/g, "$1 ")
        .trim()
        .substring(0, 19); // 16 digits + 3 spaces
    } else if (name === "cardExpiry") {
      value = value
        .replace(/\D/g, "")
        .replace(/(\d{2})/, "$1/")
        .substring(0, 5); // MM/YY
    } else if (name === "cardCvc") {
      value = value.replace(/\D/g, "").substring(0, 4); // 3 or 4 digits
    }

    setCardDetails((prev) => ({ ...prev, [name]: value }));
  };

  const packagePrices: Record<string, number> = {
    basic: 29,
    standard: 99,
    premium: 299,
  };
  const amount = packagePrices[selectedPackage] || 29;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    if (
      !cardDetails.cardName ||
      cardDetails.cardNumber.replace(/\s/g, "").length < 16 ||
      cardDetails.cardExpiry.length < 5 ||
      cardDetails.cardCvc.length < 3
    ) {
      showToast("Please fill in valid card credentials.", "error");
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch("/api/purchase", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          packageName: selectedPackage,
          ...cardDetails,
        }),
      });

      const data = await res.json();

      if (res.ok) {
        setIsSuccess(true);
        showToast(data.message, "success");
        await refreshUser(); // update context user package status in navbar instantly
      } else {
        showToast(data.error || "Payment failed.", "error");
      }
    } catch (err) {
      showToast("Network error during payment process.", "error");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
        <div className="max-w-md w-full bg-white rounded-3xl shadow-2xl p-10 border border-gray-100 text-center animate-slide-in">
          <div className="flex justify-center mb-6">
            <FaCheckCircle className="text-green-500 text-7xl" />
          </div>
          <h2 className="text-3xl font-extrabold text-[#060A5D] mb-4">Subscription Activated!</h2>
          <p className="text-gray-600 mb-8 leading-relaxed">
            Thank you for subscribing to the <span className="font-bold text-[#0166FF] capitalize">{selectedPackage} Plan</span>. Your account is now upgraded and all plan features are instantly unlocked.
          </p>
          <div className="bg-gray-50 rounded-2xl p-4 mb-8 text-left border border-gray-100">
            <div className="flex justify-between text-sm py-1.5">
              <span className="text-gray-500">Subscribed plan:</span>
              <span className="font-bold text-[#060A5D] capitalize">{selectedPackage}</span>
            </div>
            <div className="flex justify-between text-sm py-1.5">
              <span className="text-gray-500">Amount Charged:</span>
              <span className="font-bold text-[#060A5D]">€{amount}.00 / month</span>
            </div>
            <div className="flex justify-between text-sm py-1.5">
              <span className="text-gray-500">Billing frequency:</span>
              <span className="font-bold text-[#060A5D]">Monthly</span>
            </div>
          </div>
          <Link
            href="/"
            className="block w-full py-4 bg-[#0166FF] hover:bg-[#0052cc] text-white font-bold rounded-xl shadow-lg shadow-[#0166FF]/20 transition-all text-center"
          >
            Go to Homepage
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="mb-8">
          <Link href="/pricing" className="inline-flex items-center gap-2 text-gray-500 hover:text-[#0166FF] transition-colors text-sm font-semibold">
            <FaChevronLeft /> Back to Pricing
          </Link>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Order Summary & Package Selection */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-3xl shadow-xl p-8 border border-gray-100">
              <h3 className="text-xl font-bold text-[#060A5D] mb-6">Select Subscription Plan</h3>
              <div className="space-y-3">
                {["basic", "standard", "premium"].map((pkg) => (
                  <label
                    key={pkg}
                    onClick={() => setSelectedPackage(pkg)}
                    className={`flex items-center justify-between p-4 rounded-2xl border-2 cursor-pointer transition-all ${
                      selectedPackage === pkg
                        ? "border-[#0166FF] bg-[#E3F0FF]/30"
                        : "border-gray-100 hover:border-gray-200"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <input
                        type="radio"
                        name="plan"
                        checked={selectedPackage === pkg}
                        onChange={() => {}} // handled by click
                        className="h-4 w-4 text-[#0166FF] border-gray-300 focus:ring-[#0166FF]"
                      />
                      <span className="font-bold capitalize text-[#060A5D]">{pkg} Plan</span>
                    </div>
                    <span className="font-extrabold text-[#060A5D]">€{packagePrices[pkg]}<span className="text-xs text-gray-500 font-medium">/mo</span></span>
                  </label>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-3xl shadow-xl p-8 border border-gray-100">
              <h3 className="text-lg font-bold text-[#060A5D] mb-4">Order Summary</h3>
              <div className="space-y-3 border-b border-gray-100 pb-4 mb-4 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-500 capitalize">{selectedPackage} Package Subscription</span>
                  <span className="font-semibold text-gray-900">€{amount}.00</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">VAT (0%)</span>
                  <span className="font-semibold text-gray-900">€0.00</span>
                </div>
              </div>
              <div className="flex justify-between items-center">
                <span className="font-bold text-[#060A5D]">Total Due:</span>
                <span className="text-2xl font-black text-[#0166FF]">€{amount}.00</span>
              </div>
            </div>
          </div>

          {/* Card Credentials Form */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-3xl shadow-xl p-8 border border-gray-100 space-y-8">
              <div>
                <h3 className="text-xl font-bold text-[#060A5D] mb-2">Secure Checkout</h3>
                <p className="text-gray-500 text-sm">Provide your card details to activate subscription instantly.</p>
              </div>

              {/* Dynamic Interactive Card Graphic */}
              <div className="relative w-full max-w-sm mx-auto h-48 rounded-2xl bg-gradient-to-br from-[#060A5D] to-[#0166FF] text-white p-6 shadow-xl flex flex-col justify-between overflow-hidden">
                <div className="absolute right-[-10%] top-[-20%] w-[50%] h-[100%] bg-white/10 rounded-full blur-xl pointer-events-none"></div>
                <div className="flex justify-between items-center">
                  <span className="text-lg font-black tracking-widest italic">VISA / MC</span>
                  <FaCreditCard className="text-3xl text-white/80" />
                </div>
                <div>
                  <span className="text-xs text-white/60 tracking-wider block mb-1">CARD NUMBER</span>
                  <span className="text-xl font-mono tracking-widest block h-7">
                    {cardDetails.cardNumber || "•••• •••• •••• ••••"}
                  </span>
                </div>
                <div className="flex justify-between items-center text-sm font-semibold">
                  <div>
                    <span className="text-[10px] text-white/50 tracking-wider block">CARDHOLDER</span>
                    <span className="tracking-wide uppercase truncate max-w-[180px] block h-5">
                      {cardDetails.cardName || "YOUR FULL NAME"}
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] text-white/50 tracking-wider block">EXPIRY</span>
                    <span className="tracking-wide font-mono block h-5">
                      {cardDetails.cardExpiry || "MM/YY"}
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] text-white/50 tracking-wider block">CVC</span>
                    <span className="tracking-wide font-mono block h-5">
                      {cardDetails.cardCvc || "•••"}
                    </span>
                  </div>
                </div>
              </div>

              {/* Checkout Form */}
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Cardholder Name</label>
                  <input
                    type="text"
                    required
                    name="cardName"
                    placeholder="John Doe"
                    value={cardDetails.cardName}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#0166FF]/20 focus:border-[#0166FF] outline-none transition-all text-gray-900"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Card Number</label>
                  <div className="relative">
                    <input
                      type="text"
                      required
                      name="cardNumber"
                      placeholder="4000 1234 5678 9010"
                      value={cardDetails.cardNumber}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#0166FF]/20 focus:border-[#0166FF] outline-none transition-all text-gray-900 font-mono tracking-wider"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Expiry Date</label>
                    <input
                      type="text"
                      required
                      name="cardExpiry"
                      placeholder="MM/YY"
                      value={cardDetails.cardExpiry}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#0166FF]/20 focus:border-[#0166FF] outline-none transition-all text-gray-900 font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">CVC / CVV</label>
                    <input
                      type="password"
                      required
                      name="cardCvc"
                      placeholder="•••"
                      value={cardDetails.cardCvc}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#0166FF]/20 focus:border-[#0166FF] outline-none transition-all text-gray-900 font-mono"
                    />
                  </div>
                </div>

                <div className="flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-xl p-4 text-xs text-gray-500">
                  <FaLock className="text-[#0166FF] text-lg flex-shrink-0" />
                  <span>
                    Your payment details are processed mock-only for staging testing. No actual charges will be processed, but details will be securely logged in backend CRUD records.
                  </span>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full flex items-center justify-center gap-2 py-4 bg-[#0166FF] text-white rounded-xl font-bold shadow-lg shadow-[#0166FF]/30 hover:bg-[#0052cc] hover:-translate-y-0.5 disabled:hover:translate-y-0 disabled:bg-gray-400 disabled:shadow-none transition-all duration-200 cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <FaSpinner className="animate-spin text-lg" />
                      Processing Secure Payment...
                    </>
                  ) : (
                    `Pay €${amount}.00 & Subscribe`
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function CheckoutPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center">
        <FaSpinner className="animate-spin text-4xl text-[#0166FF]" />
      </div>
    }>
      <CheckoutContent />
    </Suspense>
  );
}
