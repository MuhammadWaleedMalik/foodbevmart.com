"use client";

import Link from "next/link";
import { FaCheckCircle, FaArrowRight } from "react-icons/fa";
import { use } from "react";

export default function ServicesLandingPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = use(params);
  const title = resolvedParams.slug.split("-").map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(" ");

  return (
    <div className="flex flex-col w-full min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative bg-[#060A5D] text-white py-24 overflow-hidden">
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[80%] bg-[#0166FF] rounded-full blur-[120px] opacity-30"></div>
        <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] bg-[#0011FF] rounded-full blur-[120px] opacity-20"></div>
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 mb-8 backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-[#0166FF] animate-pulse"></span>
            <span className="text-sm font-medium text-blue-100">Professional Services</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6 leading-tight">
            Expert <span className="text-[#0166FF]">{title}</span>
          </h1>
          <p className="text-xl text-blue-100/80 mb-10 max-w-2xl mx-auto leading-relaxed">
            Optimize your supply chain, reduce costs, and source globally with confidence. Our team of experts provides end-to-end support for your procurement needs.
          </p>
          <button className="inline-flex h-14 items-center justify-center rounded-xl bg-[#0166FF] px-8 text-base font-bold text-white shadow-lg hover:bg-[#0052cc] hover:-translate-y-1 transition-all duration-300">
            Book a Free Consultation
            <FaArrowRight className="ml-2" />
          </button>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 md:p-12">
            <h2 className="text-3xl font-bold text-[#060A5D] mb-6">Why partner with us for {title}?</h2>
            <p className="text-gray-600 mb-8 text-lg leading-relaxed">
              Navigating global sourcing requires deep market knowledge, established relationships, and rigorous quality control. Our {title} service is designed to mitigate risks and maximize your margins.
            </p>

            <div className="space-y-6">
              {[
                "Global network of verified manufacturers",
                "Rigorous quality assurance and compliance checks",
                "End-to-end supply chain management",
                "Negotiation support for better margins",
                "Private label and custom formulation expertise"
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-4">
                  <div className="mt-1 flex-shrink-0">
                    <FaCheckCircle className="text-[#0166FF] text-xl" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-800 text-lg">{item}</h3>
                    <p className="text-gray-500 mt-1">We handle the heavy lifting so you can focus on growing your brand.</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
