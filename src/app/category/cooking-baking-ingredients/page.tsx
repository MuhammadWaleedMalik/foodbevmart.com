"use client";

import React, { useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';

export default function CookingBakingIngredientsPage() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <main className="flex-grow">
        <div className="min-h-screen bg-white">
          <section className="bg-gradient-hero w-full flex justify-center py-16 md:py-24">
            <div className="container px-4 sm:px-6">
              <nav aria-label="breadcrumb" className="mb-5">
                <ol className="flex items-center gap-2 text-sm">
                  <li><Link className="text-blue-900 hover:text-blue-950 transition-colors font-medium" href="/">Home</Link></li>
                  <li aria-hidden="true" className="text-blue-400">&gt;&gt;</li>
                  <li className="text-blue-950 font-semibold" aria-current="page">Cooking & Baking Ingredients</li>
                </ol>
              </nav>
              <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
                <div className="order-2 lg:order-1">
                  <div className="relative overflow-hidden rounded-2xl">
                    <img alt="Cooking & Baking Ingredients" width="1280" height="960" className="relative w-full rounded-2xl shadow-lg object-cover aspect-[4/3]" src="https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80" />
                  </div>
                </div>
                <div className="order-1 lg:order-2">
                  <h1 className="text-3xl md:text-4xl font-bold leading-[1.05] text-gray-900">15 Best Cooking & Baking Ingredients Manufacturers</h1>
                  <p className="mt-6 text-base md:text-lg text-gray-700 leading-relaxed">
                    Connect with bulk suppliers of high-grade flours, organic sweeteners, baking powders, starches, cooking oils, and wholesale spices. Partner with global mills and ingredient processors meeting strict BRCGS standards.
                  </p>
                  <div className="mt-8 flex flex-col sm:flex-row flex-wrap gap-3">
                    <Link href="/suppliers" className="inline-flex items-center justify-center gap-2 rounded-md text-sm font-medium transition-colors bg-[#0166FF] text-white shadow-md hover:bg-[#0052cc] h-11 px-6">
                      Browse all suppliers
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
