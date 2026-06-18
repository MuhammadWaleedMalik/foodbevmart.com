"use client";

import React, { useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';

export default function AppetisersSnacksPage() {
  const [expandedDesc, setExpandedDesc] = useState(false);
  const description = `Looking for verified Appetisers & Snacks manufacturers to meet your B2B procurement needs? From chips and pretzels to gourmet cheese bites, onion rings, and frozen appetizers, we connect retail buyers and category managers with trusted global suppliers. Our partners adhere to strict food safety certifications, offering private label packaging, bulk wholesale, and flexible MOQs. Explore high-quality snack options today and request custom quotes directly from top-rated manufacturers.`;

  return (
    <div className="flex flex-col min-h-screen bg-white">
      <main className="flex-grow">
        <div className="min-h-screen bg-white">
          {/* Hero Section */}
          <section className="bg-gradient-hero w-full flex justify-center py-16 md:py-24">
            <div className="container px-4 sm:px-6">
              <nav aria-label="breadcrumb" className="mb-5">
                <ol className="flex items-center gap-2 text-sm">
                  <li><Link className="text-blue-900 hover:text-blue-950 transition-colors font-medium" href="/">Home</Link></li>
                  <li aria-hidden="true" className="text-blue-400">&gt;&gt;</li>
                  <li className="text-blue-950 font-semibold" aria-current="page">Appetisers & Snacks</li>
                </ol>
              </nav>
              <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
                <div className="order-2 lg:order-1">
                  <div className="relative overflow-hidden rounded-2xl">
                    <img alt="Appetisers & Snacks" width="1280" height="960" className="relative w-full rounded-2xl shadow-lg object-cover aspect-[4/3]" src="https://images.unsplash.com/photo-1541532713592-79a0317b6b77?auto=format&fit=crop&w=800&q=80" />
                  </div>
                </div>
                <div className="order-1 lg:order-2">
                  <div className="inline-flex items-center gap-2 text-xs font-semibold text-primary mb-3 bg-transparent px-0 py-0">
                    Verified Suppliers · Updated 2026
                  </div>
                  <h1 className="text-3xl md:text-4xl font-bold leading-[1.05] text-gray-900">15 Best Appetisers & Snacks Manufacturers & Suppliers</h1>
                  <div className="mt-6">
                    <p className={`text-base md:text-lg text-gray-700 leading-relaxed transition-all duration-300 ${expandedDesc ? '' : 'line-clamp-[10]'}`}>{description}</p>
                    <button onClick={() => setExpandedDesc(!expandedDesc)} className="mt-2 text-primary font-semibold hover:underline flex items-center gap-1 text-sm">
                      {expandedDesc ? 'See less' : 'See more'}
                    </button>
                  </div>
                  <div className="mt-8 flex flex-col sm:flex-row flex-wrap gap-3">
                    <Link href="/suppliers" className="inline-flex items-center justify-center gap-2 rounded-md text-sm font-medium transition-colors bg-[#0166FF] text-white shadow-md hover:bg-[#0052cc] h-11 px-6">
                      Browse all suppliers
                    </Link>
                    <Link href="/quote" className="inline-flex items-center justify-center gap-2 rounded-md text-sm font-medium transition-colors border border-gray-300 bg-white text-gray-700 hover:bg-gray-50 h-11 px-6">
                      Request a custom quote
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Suppliers List Section */}
          <section id="suppliers" className="py-20 w-full flex justify-center bg-white border-t border-gray-100">
            <div className="container px-4 sm:px-6">
              <div className="max-w-2xl mb-12">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#0166FF]">Top picks</span>
                <h2 className="mt-2 text-3xl md:text-4xl font-bold text-gray-900">Featured Suppliers</h2>
                <p className="mt-3 text-gray-600">Hand-selected Appetisers & Snacks manufacturing companies ranked by production scale, certifications, and buyer reviews.</p>
              </div>
              <div className="space-y-4">
                {/* Supplier 1 */}
                <article className="group rounded-2xl border border-gray-200 bg-white p-6 md:p-7 shadow-sm hover:shadow-md hover:border-[#0166FF]/30 transition-all">
                  <div className="grid gap-6 md:grid-cols-[auto_1fr_auto] md:items-start">
                    <div className="shrink-0">
                      <div className="w-14 h-14 bg-gray-100 rounded-xl flex items-center justify-center font-bold text-[#0166FF]">SF</div>
                    </div>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2 mb-1.5">
                        <h3 className="text-xl font-bold text-gray-900">SnackFoods Co.</h3>
                        <span className="inline-flex items-center gap-1 rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-semibold text-[#0166FF]">Verified</span>
                      </div>
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-gray-500 mb-3">
                        <span>Brussels, Belgium</span>
                        <span>MOQ: 5,000 units</span>
                      </div>
                      <p className="text-sm text-gray-700 leading-relaxed mb-3">SnackFoods Co. produces high-quality crisps, baked snacks, and custom appetizers for major retail brands. Equipped with state-of-the-art baking facilities, we provide specialized allergen-free and organic snack options.</p>
                    </div>
                    <div className="flex flex-col items-end gap-3 md:min-w-[180px]">
                      <Link href="/quote" className="w-full">
                        <button className="w-full inline-flex items-center justify-center bg-[#0166FF] text-white font-semibold py-2 px-4 rounded-lg hover:bg-[#0052cc] transition-colors text-sm">
                          Request quote
                        </button>
                      </Link>
                    </div>
                  </div>
                </article>
              </div>
            </div>
          </section>

          {/* Guide Section */}
          <section id="guide" className="bg-gray-50 border-y border-gray-200 py-20 w-full flex justify-center">
            <div className="container w-full px-4 sm:px-6">
              <h2 className="text-3xl font-bold text-gray-900 mb-8">How to Choose an Appetisers & Snacks Supplier</h2>
              <div className="space-y-6 text-lg text-gray-700 leading-relaxed">
                <p>When selecting a snacks supplier, target packaging capability, organic credentials, and product consistency. High quality control prevents flavor variance and shipping damage across retail shelves.</p>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
