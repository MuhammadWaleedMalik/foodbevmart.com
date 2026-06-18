"use client";

// pages/category/beverages.jsx or app/category/beverages/page.jsx

import React, { useState } from 'react';
import Head from 'next/head';
import Image from 'next/image';
import Link from 'next/link';

const BeveragesPage = () => {
  const [expandedDesc, setExpandedDesc] = useState(false);
  const description = `Looking for verified Beverage manufacturers to meet your procurement needs? From soft drinks and juices to energy drinks, functional waters, and ready-to-drink teas, we connect B2B buyers with trusted suppliers offering premium-quality Beverages for wholesale, private label, and bulk sourcing. Our Beverage suppliers uphold industry standards, providing products that meet strict compliance and certification benchmarks, ensuring both taste and quality. Whether you're a category manager or procurement professional, explore a wide range of options for contract manufacturing and sourcing. Begin browsing suppliers today and take the first step toward securing top-tier Beverages for your business.`;

  return (
    <>
      <Head>
        <title>15 Best Beverage Manufacturers & Suppliers | Torg</title>
        <meta name="description" content="Find top Beverage manufacturers and suppliers for your business ✓ High-quality products ✓ Competitive prices ✓ Fast quotes ✓ Sign up for free now" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className="flex flex-col min-h-screen bg-white">
        <main className="flex-grow">
          <div className="min-h-screen bg-white">
            {/* Hero Section */}
            <section className="bg-gradient-hero w-full flex justify-center">
              <div className="container relative pb-16 pt-8 md:py-24 px-4 sm:px-6">
                <nav aria-label="breadcrumb" className="mb-5 lg:absolute lg:top-[8rem] lg:left-6">
                  <ol className="flex items-center gap-2 text-sm">
                    <li><Link className="text-blue-900 hover:text-blue-950 transition-colors font-medium" href="/">Home</Link></li>
                    <li aria-hidden="true" className="text-blue-400">&gt;&gt;</li>
                    <li className="text-blue-950 font-semibold" aria-current="page">Beverages</li>
                  </ol>
                </nav>
                <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center lg:pt-10">
                  <div className="order-2 lg:order-1">
                    <div className="relative overflow-hidden rounded-2xl">
                      <div className="absolute -inset-4 rounded-[2rem] bg-primary/10 blur-2xl" aria-hidden="true"></div>
                      <img alt="Assorted beverage cans and bottles on a modern table" width="1280" height="960" className="relative w-full rounded-2xl shadow-elevated object-cover aspect-[4/3]" src="https://storage.googleapis.com/torg-cms-media/media/original_images/Beer_55CqPHd.webp" />
                    </div>
                  </div>
                  <div className="order-1 lg:order-2">
                    <div className="inline-flex items-center gap-2 text-xs font-semibold text-primary mb-3 bg-transparent px-0 py-0 md:rounded-full md:bg-primary-soft md:px-3 md:py-1">
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-shield-check h-3.5 w-3.5"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"></path><path d="m9 12 2 2 4-4"></path></svg>
                      Verified Suppliers · Updated 2026
                    </div>
                    <h1 className="text-3xl md:text-3xl lg:text-4xl font-bold leading-[1.05] text-gray-900">15 Best Beverage Manufacturers & Suppliers</h1>
                    <div className="mt-6">
                      <p className={`text-base md:text-lg text-gray-700 leading-relaxed transition-all duration-300 ${expandedDesc ? '' : 'line-clamp-[10]'}`}>{description}</p>
                      <button onClick={() => setExpandedDesc(!expandedDesc)} className="mt-2 text-primary font-semibold hover:underline flex items-center gap-1 text-sm">
                        {expandedDesc ? 'See less' : 'See more'} <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={`lucide lucide-chevron-down h-4 w-4 transition-transform ${expandedDesc ? 'rotate-180' : ''}`}><path d="m6 9 6 6 6-6"></path></svg>
                      </button>
                    </div>
                    <div className="mt-8 flex flex-col sm:flex-row flex-wrap gap-3">
                      <Link href="https://app.usetorg.com/suppliers" className="inline-flex items-center justify-center gap-2 rounded-md text-sm font-medium transition-colors bg-gradient-primary text-white shadow-card hover:shadow-elevated hover:-translate-y-0.5 transition-all h-10 px-4 py-2 group flex-1 min-w-[8rem] h-auto min-h-[2.75rem] py-2.5 px-4 sm:px-6 text-center">
                        <span className="whitespace-normal leading-tight">Browse all suppliers</span>
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right ml-1.5 h-4 w-4 shrink-0 transition-base group-hover:translate-x-0.5"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>
                      </Link>
                      <Link href="https://app.usetorg.com/sign-up?intent=create_rfi" className="inline-flex items-center justify-center gap-2 rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 border-2 border-primary/20 bg-white text-primary hover:bg-primary-soft hover:border-primary transition-all h-10 px-4 py-2 flex-1 min-w-[8rem] h-auto min-h-[2.75rem] py-2.5 px-4 sm:px-6 text-center">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-file-text mr-1.5 h-4 w-4 shrink-0"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"></path><path d="M14 2v4a2 2 0 0 0 2 2h4"></path><path d="M10 9H8"></path><path d="M16 13H8"></path><path d="M16 17H8"></path></svg>
                        <span className="whitespace-normal leading-tight">Request a custom quote</span>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Suppliers List Section */}
            <section id="suppliers" className="py-20 md:py-20 w-full flex justify-center bg-white">
              <div className="container px-4 sm:px-6">
                <div className="max-w-2xl mb-12">
                  <span className="text-xs font-semibold uppercase tracking-wider text-primary">Top picks</span>
                  <h2 className="mt-2 text-3xl md:text-4xl font-bold text-gray-900">Featured Suppliers</h2>
                  <p className="mt-3 text-gray-600">Hand-selected beverage manufacturing companies and suppliers ranked by production scale, certifications, and buyer reviews.</p>
                </div>
                <div className="space-y-4">
                  {/* Supplier 1 */}
                  <article className="group rounded-2xl border border-gray-200 bg-white p-6 md:p-7 shadow-card hover:shadow-elevated hover:border-primary/30 transition-base">
                    <div className="grid gap-6 md:grid-cols-[auto_1fr_auto] md:items-start">
                      <div className="shrink-0">
                        <img alt="RefreshCo logo" loading="lazy" width="56" height="56" decoding="async" data-nimg="1" className="rounded-xl w-14 h-14 object-contain border border-gray-200" src="https://placehold.co/56x56/0063FF/white?text=RC" style={{ color: 'transparent' }} />
                      </div>
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2 mb-1.5">
                          <h3 className="text-xl font-bold text-gray-900">RefreshCo Beverages GmbH</h3>
                          <span className="inline-flex items-center gap-1 rounded-full bg-primary-soft px-2 py-0.5 text-[11px] font-semibold text-primary"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-shield-check h-3 w-3"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"></path><path d="m9 12 2 2 4-4"></path></svg> Verified</span>
                        </div>
                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-gray-600 mb-3">
                          <span className="flex items-center gap-1 text-gray-700"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-map-pin h-3.5 w-3.5"><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"></path><circle cx="12" cy="10" r="3"></circle></svg> Berlin, Germany</span>
                          <span className="flex items-center gap-1 text-gray-700"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-package h-3.5 w-3.5"><path d="M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z"></path><path d="M12 22V12"></path><polyline points="3.29 7 12 12 20.71 7"></polyline><path d="m7.5 4.27 9 5.15"></path></svg> MOQ Flexible</span>
                        </div>
                        <p className="text-sm text-gray-700 leading-relaxed mb-3">RefreshCo is a leading European beverage company specializing in carbonated soft drinks, premium juices, and functional waters. With state-of-the-art production facilities and a commitment to sustainability, they offer a wide range of products for retail, foodservice, and private label partnerships.</p>
                        <div className="space-y-1 mt-2">
                          <div className="flex flex-wrap items-center gap-x-2 gap-y-1.5">
                            <span className="text-[11px] text-gray-500 font-normal shrink-0">Products</span>
                            <div className="flex flex-wrap gap-1.5 items-center">
                              <span className="inline-flex items-center rounded-md px-2.5 py-1 text-[11px] font-normal transition-colors bg-gray-100 text-gray-700">Soft Drinks</span>
                              <span className="inline-flex items-center rounded-md px-2.5 py-1 text-[11px] font-normal transition-colors bg-gray-100 text-gray-700">Juices</span>
                              <span className="inline-flex items-center rounded-md px-2.5 py-1 text-[11px] font-normal transition-colors bg-gray-100 text-gray-700">Functional Water</span>
                              <span className="inline-flex items-center rounded-md px-2.5 py-1 text-[11px] font-normal transition-colors bg-gray-100 text-gray-700">Energy Drinks</span>
                            </div>
                          </div>
                          <div className="flex flex-wrap items-center gap-x-2 gap-y-1.5">
                            <span className="text-[11px] text-gray-500 font-normal shrink-0">Certificates</span>
                            <div className="flex flex-wrap gap-1.5 items-center">
                              <span className="inline-flex items-center rounded-md px-2.5 py-1 text-[11px] font-normal transition-colors bg-transparent border border-gray-300 text-gray-600">IFS</span>
                              <span className="inline-flex items-center rounded-md px-2.5 py-1 text-[11px] font-normal transition-colors bg-transparent border border-gray-300 text-gray-600">BRCGS</span>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="flex flex-col items-end gap-3 md:min-w-[180px]">
                        <Link href="https://app.usetorg.com/sign-up?intent=create_rfi" className="w-full md:w-auto">
                          <button className="inline-flex items-center justify-center gap-2 rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-gradient-primary text-white shadow-card hover:shadow-elevated hover:-translate-y-0.5 transition-all h-9 rounded-md px-3 w-full group/btn">
                            Request quote <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right ml-1.5 h-3.5 w-3.5 transition-base group-hover/btn:translate-x-0.5"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>
                          </button>
                        </Link>
                        <Link className="text-xs font-medium text-gray-500 hover:text-primary transition-base" href="/en/suppliers/refreshco">View profile →</Link>
                      </div>
                    </div>
                  </article>

                  {/* Supplier 2 */}
                  <article className="group rounded-2xl border border-gray-200 bg-white p-6 md:p-7 shadow-card hover:shadow-elevated hover:border-primary/30 transition-base">
                    <div className="grid gap-6 md:grid-cols-[auto_1fr_auto] md:items-start">
                      <div className="shrink-0">
                        <img alt="NatureSip logo" loading="lazy" width="56" height="56" decoding="async" data-nimg="1" className="rounded-xl w-14 h-14 object-contain border border-gray-200" src="https://placehold.co/56x56/00A86B/white?text=NS" style={{ color: 'transparent' }} />
                      </div>
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2 mb-1.5">
                          <h3 className="text-xl font-bold text-gray-900">NatureSip Ltd.</h3>
                          <span className="inline-flex items-center gap-1 rounded-full bg-primary-soft px-2 py-0.5 text-[11px] font-semibold text-primary"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-shield-check h-3 w-3"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"></path><path d="m9 12 2 2 4-4"></path></svg> Verified</span>
                        </div>
                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-gray-600 mb-3">
                          <span className="flex items-center gap-1"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-map-pin h-3.5 w-3.5"><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"></path><circle cx="12" cy="10" r="3"></circle></svg> Verona, Italy</span>
                          <span className="flex items-center gap-1"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-package h-3.5 w-3.5"><path d="M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z"></path><path d="M12 22V12"></path><polyline points="3.29 7 12 12 20.71 7"></polyline><path d="m7.5 4.27 9 5.15"></path></svg> MOQ 10,000 units</span>
                        </div>
                        <p className="text-sm text-gray-700 leading-relaxed mb-3">NatureSip crafts high-quality organic juices, smoothies, and plant-based beverages. Using locally sourced fruits and sustainable packaging, they are the perfect partner for health-focused retail brands seeking premium, clean-label products for private label.</p>
                        <div className="space-y-1 mt-2">
                          <div className="flex flex-wrap items-center gap-x-2 gap-y-1.5">
                            <span className="text-[11px] text-gray-500 font-normal shrink-0">Products</span>
                            <div className="flex flex-wrap gap-1.5 items-center">
                              <span className="inline-flex items-center rounded-md px-2.5 py-1 text-[11px] font-normal transition-colors bg-gray-100 text-gray-700">Organic Juice</span>
                              <span className="inline-flex items-center rounded-md px-2.5 py-1 text-[11px] font-normal transition-colors bg-gray-100 text-gray-700">Smoothies</span>
                              <span className="inline-flex items-center rounded-md px-2.5 py-1 text-[11px] font-normal transition-colors bg-gray-100 text-gray-700">Plant-based Drinks</span>
                              <span className="inline-flex items-center rounded-md px-2.5 py-1 text-[11px] font-normal transition-colors bg-gray-100 text-gray-700">Functional Shots</span>
                            </div>
                          </div>
                          <div className="flex flex-wrap items-center gap-x-2 gap-y-1.5">
                            <span className="text-[11px] text-gray-500 font-normal shrink-0">Certificates</span>
                            <div className="flex flex-wrap gap-1.5 items-center">
                              <span className="inline-flex items-center rounded-md px-2.5 py-1 text-[11px] font-normal transition-colors bg-transparent border border-gray-300 text-gray-600">USDA Organic</span>
                              <span className="inline-flex items-center rounded-md px-2.5 py-1 text-[11px] font-normal transition-colors bg-transparent border border-gray-300 text-gray-600">FSSC 22000</span>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="flex flex-col items-end gap-3 md:min-w-[180px]">
                        <Link href="https://app.usetorg.com/sign-up?intent=create_rfi" className="w-full md:w-auto">
                          <button className="inline-flex items-center justify-center gap-2 rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-gradient-primary text-white shadow-card hover:shadow-elevated hover:-translate-y-0.5 transition-all h-9 rounded-md px-3 w-full group/btn">
                            Request quote <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right ml-1.5 h-3.5 w-3.5 transition-base group-hover/btn:translate-x-0.5"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>
                          </button>
                        </Link>
                        <Link className="text-xs font-medium text-gray-500 hover:text-primary transition-base" href="/en/suppliers/naturesip">View profile →</Link>
                      </div>
                    </div>
                  </article>
                </div>
              </div>
            </section>

            {/* Free Quote Banner */}
            <div className="container pb-12 mx-auto">
              <div className="flex flex-col lg:flex-row items-center justify-between space-y-3 lg:space-y-0 lg:space-x-3 bg-gradient-to-r from-[#3666ED] to-[#04082F] text-white py-4 px-4 sm:px-6 mt-4 mb-4 rounded-xl mx-auto max-w-5xl w-full">
                <button className="flex items-center gap-2 bg-white text-blue-700 font-medium py-1 px-4 rounded-md hover:bg-gray-100 button-hover-scale">
                  <span className="font-bold">Sign Up</span>
                </button>
                <div className="flex items-center justify-center lg:space-x-3">
                  <svg className="h-8 w-8 hidden lg:block" width="58" height="40" viewBox="0 0 58 40" fill="none" xmlns="http://www.w3.org/2000/svg">{/* ... SVG paths ... */}</svg>
                  <span className="text-base sm:text-lg font-medium text-center">Get quotes for your product completely <span className="font-bold text-lg sm:text-xl ml-1">for free!</span></span>
                  <svg className="h-8 w-8 hidden lg:block" width="58" height="40" viewBox="0 0 58 40" fill="none" xmlns="http://www.w3.org/2000/svg">{/* ... SVG paths ... */}</svg>
                </div>
                <button className="flex items-center gap-2 bg-white text-blue-700 font-medium py-1 px-4 rounded-md hover:bg-gray-100 button-hover-scale">Contact suppliers</button>
              </div>
            </div>

            {/* Buy Beverage Products Section */}
            <section className="w-full font-sans bg-white py-8 mt-8 overflow-hidden">
              <div className="container mx-auto px-4 sm:px-6 mb-6 flex flex-col sm:flex-row sm:items-end justify-between items-start gap-4">
                <div><h2 className="text-3xl font-bold text-brandeis_blue">Buy Beverage Products</h2><p className="text-gray-600 mt-1">8 products available</p></div>
                <Link className="inline-flex flex-shrink-0 items-center gap-1.5 text-blue-600 hover:text-blue-800 hover:underline font-semibold transition-colors" href="/wholesale/products">View All Products <span aria-hidden="true">→</span></Link>
              </div>
              <div className="container mx-auto px-4 sm:px-6 relative">
                <div className="flex gap-6 overflow-x-auto scroll-smooth pb-4 hide-scrollbar">
                  {/* Product Card 1 */}
                  <div className="flex-shrink-0 w-[calc(50%-12px)] sm:w-[calc(33.333%-16px)] lg:w-[calc(25%-18px)] xl:w-[calc(20%-19.2px)] min-w-[200px]">
                    <div className="group relative bg-white rounded-lg overflow-hidden shadow-[0px_1px_4px_1px_#6787AD10] hover:shadow-[0px_2px_8px_2px_#6787AD15] transition-all duration-300 flex flex-col h-full border border-gray-100">
                      <div className="relative overflow-hidden w-full h-[200px] bg-gray-50">
                        <Link className="block h-full w-full" href="/products/energy-drink"><img alt="Energy Drink" loading="lazy" width="300" height="220" decoding="async" className="w-full h-full object-cover object-center transition-transform duration-200 group-hover:scale-[1.02]" src="https://placehold.co/300x220/333/white?text=Energy+Drink" /></Link>
                      </div>
                      <div className="flex flex-col flex-1 p-4 gap-2">
                        <h3 className="text-lg font-semibold text-gray-900 line-clamp-2"><Link className="hover:text-blue-600 transition-colors" href="/products/energy-drink">Energy Drink 330ml</Link></h3>
                        <div className="flex flex-wrap gap-1 mb-4"><div className="inline-flex items-center gap-1 bg-transparent text-blue-600 border border-blue-200 px-2 py-1 rounded-full text-xs"><svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd"></path></svg>Austria</div></div>
                        <Link href="https://app.usetorg.com/sign-up?type=Buyer&mode=Access%20-%20Signup" className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium h-9 px-3 w-full mt-auto bg-gradient-primary text-white shadow-card hover:shadow-elevated hover:-translate-y-0.5 transition-all group/btn">Submit Request <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right ml-1.5 h-3.5 w-3.5 transition-base group-hover/btn:translate-x-0.5"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg></Link>
                      </div>
                    </div>
                  </div>
                  {/* Product Card 2 */}
                  <div className="flex-shrink-0 w-[calc(50%-12px)] sm:w-[calc(33.333%-16px)] lg:w-[calc(25%-18px)] xl:w-[calc(20%-19.2px)] min-w-[200px]">
                    <div className="group relative bg-white rounded-lg overflow-hidden shadow-[0px_1px_4px_1px_#6787AD10] hover:shadow-[0px_2px_8px_2px_#6787AD15] transition-all duration-300 flex flex-col h-full border border-gray-100">
                      <div className="relative overflow-hidden w-full h-[200px] bg-gray-50">
                        <Link className="block h-full w-full" href="/products/iced-tea"><img alt="Iced Tea" loading="lazy" width="300" height="220" decoding="async" className="w-full h-full object-cover object-center transition-transform duration-200 group-hover:scale-[1.02]" src="https://placehold.co/300x220/444/white?text=Iced+Tea" /></Link>
                      </div>
                      <div className="flex flex-col flex-1 p-4 gap-2">
                        <h3 className="text-lg font-semibold text-gray-900 line-clamp-2"><Link className="hover:text-blue-600 transition-colors" href="/products/iced-tea">Premium Iced Tea Lemon 330ml</Link></h3>
                        <div className="flex flex-wrap gap-1 mb-4"><div className="inline-flex items-center gap-1 bg-transparent text-blue-600 border border-blue-200 px-2 py-1 rounded-full text-xs"><svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd"></path></svg>Germany</div></div>
                        <Link href="https://app.usetorg.com/sign-up?type=Buyer&mode=Access%20-%20Signup" className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium h-9 px-3 w-full mt-auto bg-gradient-primary text-white shadow-card hover:shadow-elevated hover:-translate-y-0.5 transition-all group/btn">Submit Request <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right ml-1.5 h-3.5 w-3.5 transition-base group-hover/btn:translate-x-0.5"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg></Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Rest of the sections (How to Choose, Red Flags, Manufacturing Process, Wholesale Prices) */}
            <section id="guide" className="bg-gray-50 border-y border-gray-200 py-20 md:py-20 w-full flex justify-center">
                <div className="container w-full px-4 sm:px-6">
                    <div className="mb-4"><span className="text-xs font-semibold uppercase tracking-wider text-primary">Procurement Guide</span></div>
                    <div className="space-y-16">
                        {/* How to Choose a Beverage Supplier */}
                        <div className="pb-12 border-b border-gray-200">
                            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8">How to Choose a Beverage Supplier</h2>
                            <div className="text-lg text-gray-700 leading-relaxed">
                                <h3 className="text-xl font-semibold text-gray-800 mb-2">Defining Product Specifications</h3>
                                <p>When selecting a beverage supplier, clearly define your needs: product type (carbonated soft drinks, juices, energy drinks, water), volume, packaging (cans, PET, glass, aseptic cartons), and any specific claims (organic, no added sugar, fortified). Providing detailed specifications helps suppliers give accurate quotes and samples.</p>
                                <h3 className="text-xl font-semibold text-gray-800 mt-6 mb-2">Ensuring Compliance with Certifications</h3>
                                <p>Food safety is critical in beverages. Look for suppliers certified with <strong>FSSC 22000</strong>, <strong>BRCGS</strong>, or <strong>IFS</strong>. For specific markets, certifications like <strong>USDA Organic</strong>, <strong>Non-GMO Project Verified</strong>, or <strong>Fair Trade</strong> are essential. Ensure they comply with local regulations on ingredients, labeling, and food contact materials.</p>
                                <h3 className="text-xl font-semibold text-gray-800 mt-6 mb-2">Evaluating Production Capacity and MOQs</h3>
                                <p>Understand the supplier's minimum order quantities (MOQs) and production capacity. High-volume suppliers may have MOQs starting at a full truckload (e.g., 24,000 cans), while others might be more flexible for smaller runs. Match their capacity to your demand to avoid supply chain bottlenecks.</p>
                            </div>
                        </div>
                        {/* Additional similar blocks for Red Flags, Manufacturing Process, Wholesale Prices */}
                        <div className="pb-12 border-b border-gray-200">
                            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8">Red Flags in Beverage Suppliers to Avoid</h2>
                            <div className="text-lg text-gray-700 leading-relaxed">
                                <h3 className="text-xl font-semibold text-gray-800 mb-2">Lack of Transparency in Ingredients</h3>
                                <p>A good supplier will be open about their ingredient sourcing. If a supplier is vague about the origin or quality of their concentrates, flavors, or water sources, it's a significant concern. Flavor consistency is paramount for building brand loyalty.</p>
                                <h3 className="text-xl font-semibold text-gray-800 mt-6 mb-2">Inadequate Quality Control</h3>
                                <p>Beverages require stringent quality control to ensure correct brix levels, carbonation, pH, and microbiological safety. Suppliers who cannot provide detailed batch records or QA documentation should be avoided. Off-flavors or inconsistent product can ruin a brand's reputation.</p>
                                <h3 className="text-xl font-semibold text-gray-800 mt-6 mb-2">Poor Packaging and Logistics</h3>
                                <p>The supplier must use food-grade, reliable packaging that maintains product integrity. Evaluate their experience with export logistics, especially for heavy liquid products. Poor palletizing, labeling, or handling can lead to damaged goods and rejected shipments.</p>
                            </div>
                        </div>
                        <div className="pb-12 border-b border-gray-200">
                            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8">Key Stages in Beverage Manufacturing Process</h2>
                            <div className="text-lg text-gray-700 leading-relaxed">
                                <h3 className="text-xl font-semibold text-gray-800 mb-2">Water Treatment</h3>
                                <p>Water is the main ingredient in most beverages. The process begins with treating water to remove impurities, chlorine, and adjust mineral content, ensuring a consistent base for flavor and product safety.</p>
                                <h3 className="text-xl font-semibold text-gray-800 mt-6 mb-2">Batching and Mixing</h3>
                                <p>Concentrates, sweeteners, acids, and flavors are precisely measured and mixed according to a master recipe. Automated systems ensure batch-to-batch consistency, controlling factors like brix (sugar content) and acidity.</p>
                                <h3 className="text-xl font-semibold text-gray-800 mt-6 mb-2">Carbonation (for CSDs)</h3>
                                <p>For carbonated soft drinks, carbon dioxide is chilled and injected into the beverage under pressure to achieve the desired level of fizz. This is done just before filling to maintain carbonation.</p>
                                <h3 className="text-xl font-semibold text-gray-800 mt-6 mb-2">Filling and Packaging</h3>
                                <p>The finished beverage is filled into containers (cans, PET, glass) in a sterile environment. The filling process is critical for preserving the product. After filling, containers are sealed, labeled, coded, and packed into secondary packaging for shipment.</p>
                            </div>
                        </div>
                        <div>
                            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8">What Are Wholesale Prices for Beverages?</h2>
                            <div className="text-lg text-gray-700 leading-relaxed">
                                <h3 className="text-xl font-semibold text-gray-800 mb-2">Global Pricing Benchmarks</h3>
                                <p>In 2026, wholesale beverage prices vary significantly. For non-carbonated beverages like juices and waters, prices can range from <strong>$0.50 to $1.80 per liter</strong>. Carbonated soft drinks often range from <strong>$0.60 to $2.20 per liter</strong>. Energy drinks and functional beverages command a premium, typically from <strong>$1.50 to $4.00 per 330ml can</strong>, driven by specialty ingredients and packaging.</p>
                                <h3 className="text-xl font-semibold text-gray-800 mt-6 mb-2">Key Cost Drivers</h3>
                                <p>The primary cost drivers include raw ingredients (concentrates, sweeteners, flavors), packaging materials (aluminum, PET resin, glass), and energy costs for production and refrigeration. Sugar prices, freight costs, and excise taxes (especially for sugar-sweetened beverages) are major variable factors. Seasonal availability of certain fruit concentrates can also cause price fluctuations.</p>
                                <h3 className="text-xl font-semibold text-gray-800 mt-6 mb-2">Managing Price Volatility</h3>
                                <p>Secure pricing by negotiating long-term contracts with your supplier, especially for sugar and aluminum. Consider diversifying your packaging mix (e.g., using more PET vs. cans) based on market costs. Regularly reviewing your supplier portfolio and staying informed on commodity market trends is crucial for cost-effective procurement.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
          </div>
        </main>
      </div>
    </>
  );
};

export default BeveragesPage;