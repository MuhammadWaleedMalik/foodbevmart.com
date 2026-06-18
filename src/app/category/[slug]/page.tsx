"use client";

import { useState, use } from "react";
import Link from "next/link";
import { FaChevronRight, FaChevronLeft, FaFilter } from "react-icons/fa";

// Sample static product data matching the home page style
const products = [
  { id: 94588, name: "Bulgur Wheat Fine 1kg", price: "€1.20", moq: 20000, privateLabelMoq: 40000, certifications: ["IFS"], country: "Turkey", shelfLife: "24 months", weight: "1kg", incoterm: "EXW", image: "https://storage.googleapis.com/torg-cms-media/media/original_images/bulgur-wheat-fine-1kg-product_06UeHdO.webp", category: "Ingredients" },
  { id: 94562, name: "Matcha Culinary Grade Organic (Kyoto, Japan) 20kg", price: "€525.00", moq: 500, privateLabelMoq: 2000, certifications: [], country: "UK", shelfLife: "12 months", weight: "20kg", incoterm: "EXW", image: "https://storage.googleapis.com/torg-cms-media/media/original_images/matcha-culinary-grade-organic-kyoto-japan-20kg-product.webp", category: "Ingredients" },
  { id: 94550, name: "Chewing Gum Peppermint 30g", price: "€0.72", moq: 20000, privateLabelMoq: 50000, certifications: ["IFS"], country: "Poland", shelfLife: "24 months", weight: "30g", incoterm: "EXW", image: "https://storage.googleapis.com/torg-cms-media/media/original_images/chewing-gum-peppermint-30g-product.webp", category: "Confectionery" },
  { id: 94546, name: "Honey Multifloral 500g", price: "€2.64", moq: 20000, privateLabelMoq: 40000, certifications: ["IFS"], country: "Spain", shelfLife: "24 months", weight: "500g", incoterm: "EXW", image: "https://storage.googleapis.com/torg-cms-media/media/original_images/honey-multifloral-500g-product.webp", category: "Honey" },
  { id: 94493, name: "Apricot Jam 370g", price: "€1.14", moq: 20000, privateLabelMoq: 40000, certifications: ["IFS"], country: "Poland", shelfLife: "24 months", weight: "370g", incoterm: "EXW", image: "https://storage.googleapis.com/torg-cms-media/media/original_images/apricot-jam-370g-product.webp", category: "Jam" },
  { id: 94488, name: "Peanut Butter Crunchy 340g", price: "€1.44", moq: 20000, privateLabelMoq: 40000, certifications: ["BRCGS"], country: "Netherlands", shelfLife: "18 months", weight: "340g", incoterm: "EXW", image: "https://storage.googleapis.com/torg-cms-media/media/original_images/peanut-butter-crunchy-340g-product.webp", category: "Peanut Butter" },
  { id: 94478, name: "Ready Meal – Pasta Bolognese 350g", price: "€1.62", moq: 20000, privateLabelMoq: null, certifications: ["IFS"], country: "Italy", shelfLife: "12 months", weight: "350g", incoterm: "EXW", image: "https://storage.googleapis.com/torg-cms-media/media/original_images/ready-meal-pasta-bolognese-350g-product_LN2NyT0.webp", category: "Ready Meals" },
  { id: 94472, name: "Earl Grey Tea 50 Bags 100g", price: "€1.02", moq: 20000, privateLabelMoq: 40000, certifications: ["IFS"], country: "Sri Lanka", shelfLife: "24 months", weight: "100g", incoterm: "EXW", image: "https://storage.googleapis.com/torg-cms-media/media/original_images/earl-grey-tea-50-bags-100g-product.webp", category: "Drinks" }
];

export default function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = use(params);
  const categoryName = resolvedParams.slug.split("-").map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(" ");

  return (
    <main className="min-h-screen bg-gray-50 flex flex-col pt-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl flex-grow mb-16">
        
        {/* Breadcrumb */}
        <div className="text-sm text-gray-500 mb-6 flex items-center gap-2">
          <Link href="/" className="hover:text-[#0166FF] transition-colors">Home</Link>
          <span>/</span>
          <Link href="/categories" className="hover:text-[#0166FF] transition-colors">Categories</Link>
          <span>/</span>
          <span className="text-gray-800 font-medium">{categoryName}</span>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Filters Sidebar */}
          <div className="w-full lg:w-64 flex-shrink-0">
            <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm sticky top-24">
              <div className="flex items-center gap-2 mb-6 text-[#060A5D] font-bold text-lg">
                <FaFilter /> Filters
              </div>
              
              <div className="space-y-6">
                <div>
                  <h4 className="font-semibold text-gray-800 mb-3">Availability</h4>
                  <label className="flex items-center gap-2 text-sm text-gray-600 mb-2 cursor-pointer">
                    <input type="checkbox" className="rounded text-[#0166FF] focus:ring-[#0166FF]" /> Available for Private Label
                  </label>
                  <label className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer">
                    <input type="checkbox" className="rounded text-[#0166FF] focus:ring-[#0166FF]" /> White Label
                  </label>
                </div>

                <div className="border-t border-gray-100 pt-4">
                  <h4 className="font-semibold text-gray-800 mb-3">Certifications</h4>
                  {["Organic", "IFS", "BRCGS", "Halal", "Kosher", "Fairtrade"].map((cert) => (
                    <label key={cert} className="flex items-center gap-2 text-sm text-gray-600 mb-2 cursor-pointer">
                      <input type="checkbox" className="rounded text-[#0166FF] focus:ring-[#0166FF]" /> {cert}
                    </label>
                  ))}
                </div>

                <div className="border-t border-gray-100 pt-4">
                  <h4 className="font-semibold text-gray-800 mb-3">Max MOQ</h4>
                  <input type="range" min="100" max="100000" className="w-full accent-[#0166FF]" />
                  <div className="flex justify-between text-xs text-gray-500 mt-1">
                    <span>100</span>
                    <span>100,000+</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1">
            <div className="bg-white border border-gray-200 rounded-xl p-8 mb-8 shadow-sm relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#E3F0FF] rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
              <div className="relative z-10">
                <h1 className="text-3xl md:text-4xl font-bold text-[#060A5D] mb-4">{categoryName} Wholesale Suppliers</h1>
                <p className="text-gray-600 max-w-2xl text-lg">
                  Browse and connect with verified B2B suppliers offering high-quality {categoryName.toLowerCase()}. Compare MOQs, pricing, and request quotes instantly.
                </p>
              </div>
            </div>

            <div className="flex justify-between items-center mb-6">
              <div className="text-sm text-gray-600 font-medium">Showing 42 products for &quot;{categoryName}&quot;</div>
              <select className="border border-gray-300 rounded-md text-sm px-3 py-2 text-gray-700 focus:outline-none focus:border-[#0166FF]">
                <option>Sort by: Recommended</option>
                <option>Price: Low to High</option>
                <option>Price: High to Low</option>
                <option>MOQ: Low to High</option>
              </select>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map((product, idx) => (
                <div key={idx} className="group relative bg-white border border-gray-100 rounded-lg overflow-hidden shadow-sm hover:shadow-md hover:border-[#A7C4FF] transition-all duration-300 flex flex-col h-full">
                  <div className="relative overflow-hidden w-full h-[200px] bg-gray-50">
                    <img src={product.image} alt={product.name} className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-105" />
                  </div>
                  <div className="flex flex-col flex-1 p-5 gap-3">
                    <h3 className="text-lg font-bold text-[#060A5D] line-clamp-2 leading-tight">
                      <Link href={`/products/${product.name.toLowerCase().replace(/\s+/g, '-')}`} className="hover:text-[#0166FF] transition-colors">{product.name}</Link>
                    </h3>
                    <p className="text-xl font-extrabold text-[#0166FF]">{product.price}</p>
                    
                    <div className="text-sm text-gray-600 space-y-1">
                      <div className="flex justify-between">
                        <span className="text-gray-500">MOQ:</span> 
                        <span className="font-semibold text-gray-800">{product.moq.toLocaleString()} units</span>
                      </div>
                      {product.privateLabelMoq && (
                        <div className="flex justify-between">
                          <span className="text-gray-500">Private Label MOQ:</span> 
                          <span className="font-semibold text-gray-800">{product.privateLabelMoq.toLocaleString()} units</span>
                        </div>
                      )}
                    </div>
                    
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      {product.certifications.map(cert => (
                        <span key={cert} className="px-2 py-1 text-[11px] font-bold uppercase tracking-wider text-[#060A5D] bg-[#E3F0FF] rounded-full">{cert}</span>
                      ))}
                      <span className="px-2 py-1 text-[11px] font-bold uppercase tracking-wider text-gray-600 bg-gray-100 border border-gray-200 rounded-full">{product.country}</span>
                      <span className="px-2 py-1 text-[11px] font-bold uppercase tracking-wider text-gray-600 bg-gray-100 border border-gray-200 rounded-full">{product.weight}</span>
                    </div>

                    <a href="https://app.usetorg.com/sign-up?type=Buyer" className="mt-auto pt-4 flex items-center justify-center w-full py-2.5 bg-white text-[#0166FF] font-semibold rounded-md border-2 border-[#0166FF] hover:bg-[#0166FF] hover:text-white transition-colors duration-200">
                      Request Quote
                    </a>
                  </div>
                </div>
              ))}
            </div>

            {/* Pagination Placeholder */}
            <div className="flex justify-center mt-12 gap-2">
              <button className="w-10 h-10 flex items-center justify-center rounded-md border border-gray-300 text-gray-500 hover:bg-gray-50"><FaChevronLeft className="w-3 h-3" /></button>
              <button className="w-10 h-10 flex items-center justify-center rounded-md bg-[#0166FF] text-white font-medium">1</button>
              <button className="w-10 h-10 flex items-center justify-center rounded-md border border-gray-300 text-gray-700 hover:bg-gray-50 font-medium">2</button>
              <button className="w-10 h-10 flex items-center justify-center rounded-md border border-gray-300 text-gray-700 hover:bg-gray-50 font-medium">3</button>
              <span className="flex items-center px-2 text-gray-400">...</span>
              <button className="w-10 h-10 flex items-center justify-center rounded-md border border-gray-300 text-gray-700 hover:bg-gray-50 font-medium">8</button>
              <button className="w-10 h-10 flex items-center justify-center rounded-md border border-gray-300 text-gray-500 hover:bg-gray-50"><FaChevronRight className="w-3 h-3" /></button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
