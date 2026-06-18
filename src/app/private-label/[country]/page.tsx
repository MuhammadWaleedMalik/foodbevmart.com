"use client";

import Link from "next/link";
import { FaMapMarkerAlt, FaCheckCircle, FaStar } from "react-icons/fa";
import { use } from "react";

export default function PrivateLabelCountryPage({ params }: { params: Promise<{ country: string }> }) {
  const resolvedParams = use(params);
  const countryName = resolvedParams.country.split("-").map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(" ");

  return (
    <div className="flex flex-col w-full min-h-screen bg-gray-50">
      {/* Hero */}
      <section className="bg-[#060A5D] text-white py-20 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-10">
          <svg viewBox="0 0 100 100" fill="currentColor">
            <circle cx="50" cy="50" r="40" />
          </svg>
        </div>
        <div className="container mx-auto px-4 max-w-6xl relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-white/10 border border-white/20 mb-6 text-sm">
            <FaMapMarkerAlt className="text-[#0166FF]" /> {countryName}
          </div>
          <h1 className="text-4xl md:text-6xl font-bold mb-4">Private Label Manufacturers in {countryName}</h1>
          <p className="text-xl text-blue-100 max-w-2xl">
            Discover verified suppliers, authentic ingredients, and premium private label manufacturers based in {countryName}. Source high-quality products directly from the source.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-16">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid lg:grid-cols-3 gap-10">
            {/* Main Listing */}
            <div className="lg:col-span-2 space-y-6">
              <h2 className="text-2xl font-bold text-[#060A5D] mb-6">Top Verified Suppliers</h2>
              
              {[1, 2, 3, 4, 5].map((item) => (
                <div key={item} className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm hover:shadow-md transition-all">
                  <div className="flex flex-col sm:flex-row gap-6">
                    <div className="w-24 h-24 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <FaStar className="text-gray-300 text-3xl" />
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="text-xl font-bold text-[#060A5D]">Premium {countryName} Foods Co.</h3>
                        <span className="bg-[#E3F0FF] text-[#0166FF] text-xs font-bold px-2 py-1 rounded">Verified</span>
                      </div>
                      <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                        Leading manufacturer of authentic regional specialties. We offer full private label services, custom packaging, and formulation.
                      </p>
                      <div className="flex flex-wrap gap-2 text-xs">
                        <span className="flex items-center gap-1 text-gray-500"><FaCheckCircle className="text-green-500" /> IFS Certified</span>
                        <span className="flex items-center gap-1 text-gray-500"><FaCheckCircle className="text-green-500" /> Organic</span>
                        <span className="flex items-center gap-1 text-gray-500"><FaMapMarkerAlt /> {countryName}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Sidebar */}
            <div className="space-y-8">
              <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
                <h3 className="font-bold text-[#060A5D] text-lg mb-4">Why source from {countryName}?</h3>
                <ul className="space-y-3 text-sm text-gray-600">
                  <li className="flex gap-2"><FaCheckCircle className="text-[#0166FF] flex-shrink-0 mt-0.5" /> Authentic, high-quality ingredients</li>
                  <li className="flex gap-2"><FaCheckCircle className="text-[#0166FF] flex-shrink-0 mt-0.5" /> Strict European quality standards (IFS/BRC)</li>
                  <li className="flex gap-2"><FaCheckCircle className="text-[#0166FF] flex-shrink-0 mt-0.5" /> Competitive pricing for bulk orders</li>
                  <li className="flex gap-2"><FaCheckCircle className="text-[#0166FF] flex-shrink-0 mt-0.5" /> Excellent export infrastructure</li>
                </ul>
              </div>

              <div className="bg-[#E3F0FF] rounded-xl p-6 text-center border border-[#A7C4FF]">
                <h3 className="font-bold text-[#060A5D] text-xl mb-2">Can&apos;t find what you need?</h3>
                <p className="text-sm text-gray-600 mb-6">Let our sourcing experts find the perfect manufacturer in {countryName} for you.</p>
                <Link href="/register" className="block w-full py-3 bg-[#0166FF] text-white rounded-lg font-bold hover:bg-[#0052cc] transition-colors">
                  Post a Sourcing Request
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
