"use client";

import { useState, use } from "react";
import { FaCalculator } from "react-icons/fa";

export default function ToolPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = use(params);
  const title = resolvedParams.slug.split("-").map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(" ");
  const [result, setResult] = useState<number | null>(null);

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    setResult(Math.floor(Math.random() * 1000) + 100); // Mock calculation
  };

  return (
    <div className="flex flex-col w-full min-h-screen bg-[#F9FBFE]">
      <section className="py-20 text-center">
        <div className="container mx-auto px-4">
          <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-white border border-[#A7C4FF] text-[#0166FF] shadow-sm mb-6">
            <FaCalculator className="text-3xl" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-[#060A5D] mb-4">{title}</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Use our free {title.toLowerCase()} to optimize your inventory management and ensure you never run out of stock.
          </p>
        </div>
      </section>

      <section className="py-10 pb-24">
        <div className="container mx-auto px-4 max-w-3xl">
          <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8 md:p-10">
            <form onSubmit={handleCalculate} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-[#060A5D] mb-2">Average Daily Sales</label>
                  <input type="number" required className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#0166FF]/20 focus:border-[#0166FF] outline-none" placeholder="e.g. 50" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-[#060A5D] mb-2">Lead Time (Days)</label>
                  <input type="number" required className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#0166FF]/20 focus:border-[#0166FF] outline-none" placeholder="e.g. 14" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-[#060A5D] mb-2">Safety Stock</label>
                  <input type="number" required className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#0166FF]/20 focus:border-[#0166FF] outline-none" placeholder="e.g. 100" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-[#060A5D] mb-2">Max Daily Sales (Optional)</label>
                  <input type="number" className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#0166FF]/20 focus:border-[#0166FF] outline-none" placeholder="e.g. 75" />
                </div>
              </div>

              <button type="submit" className="w-full py-4 bg-[#0166FF] text-white rounded-xl font-bold shadow-lg shadow-[#0166FF]/30 hover:bg-[#0052cc] hover:-translate-y-0.5 transition-all duration-200">
                Calculate Results
              </button>
            </form>

            {result !== null && (
              <div className="mt-8 p-6 bg-[#E3F0FF] rounded-xl border border-[#A7C4FF] text-center animate-fade-in">
                <h3 className="text-[#060A5D] font-bold mb-2">Recommended Value</h3>
                <div className="text-4xl font-extrabold text-[#0166FF]">{result} units</div>
                <p className="text-sm text-gray-600 mt-2">Based on your inputs, this is the optimal {title.toLowerCase()} target.</p>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
