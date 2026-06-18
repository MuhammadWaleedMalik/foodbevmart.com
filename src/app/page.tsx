"use client";

import { div, section } from "framer-motion/client";
import Image from "next/image";
import Link from "next/link";
import { useState, useRef, useEffect } from "react";
import {
  FaChevronRight, FaChevronLeft, FaSearch, FaStar,
  FaArrowRight, FaShieldAlt, FaGlobe, FaClock, FaCheckCircle,
  FaTruck, FaFileAlt, FaShoppingBag,
  FaStore, FaChartLine
} from "react-icons/fa";

// ============================================================================
// COLOR CONSTANTS
// ============================================================================
const PRIMARY_BLUE = "#2267F6";
const DEEP_NAVY = "#02082E";
const LIGHT_BLUE = "#A7C4FF";
const BG_GRAY = "#F9FBFE";
const TEXT_DARK = "#1E293B";

// ============================================================================
// PRODUCTS DATA (Popular Products section)
// ============================================================================
const popularProducts = [
  { id: 1, name: "Kitchen Cleaning Spray 550g", price: "€0.77", moq: 2000, privateLabelMoq: 20000, category: "Household Products", certifications: ["IFS"], country: "Romania", shelfLife: "12 months", weight: "550g", incoterm: "EXW", imageUrl: "https://storage.googleapis.com/torg-cms-media/media/original_images/kitchen-cleaning-spray-550g-product_YFabFhS.webp" },
  { id: 2, name: "Bouillon Cubes Chicken 60g", price: "€0.60", moq: 20000, privateLabelMoq: 40000, category: "Pantry", certifications: ["IFS"], country: "Switzerland", shelfLife: "24 months", weight: "60g", incoterm: "EXW", imageUrl: "https://storage.googleapis.com/torg-cms-media/media/original_images/bouillon-cubes-chicken-60g-product.webp" },
  { id: 3, name: "Vanilla Sugar 10x8g 80g", price: "€0.48", moq: 20000, privateLabelMoq: 40000, category: "Pantry", certifications: ["IFS"], country: "Germany", shelfLife: "24 months", weight: "80g", incoterm: "EXW", imageUrl: "https://storage.googleapis.com/torg-cms-media/media/original_images/vanilla-sugar-10x8g-80g-product.webp" },
  { id: 4, name: "Peanut Butter Crunchy 340g", price: "€1.44", moq: 20000, privateLabelMoq: 40000, category: "Peanut Butter", certifications: ["BRCGS"], country: "Netherlands", shelfLife: "18 months", weight: "340g", incoterm: "EXW", imageUrl: "https://storage.googleapis.com/torg-cms-media/media/original_images/peanut-butter-crunchy-340g-product.webp" },
  { id: 5, name: "Crunchy Muesli Hazelnuts 450g", price: "€1.20", moq: 2000, privateLabelMoq: 20000, category: "Breakfast Cereals", certifications: ["BRCGS"], country: "Lithuania", shelfLife: "9 months", weight: "450g", incoterm: "EXW", imageUrl: "https://storage.googleapis.com/torg-cms-media/media/original_images/crunchy-muesli-hazelnuts-450g-product_PlJJVo2.webp" },
  { id: 6, name: "Cannellini Beans 400g", price: "€0.55", moq: 20000, privateLabelMoq: 40000, category: "Canned Food", certifications: ["IFS"], country: "Italy", shelfLife: "36 months", weight: "400g", incoterm: "EXW", imageUrl: "https://storage.googleapis.com/torg-cms-media/media/original_images/cannellini-beans-400g-product.webp" },
  { id: 7, name: "Liquid Textile Care Fabric Softener 550g", price: "€0.67", moq: 2000, privateLabelMoq: 20000, category: "Fabric Softener", certifications: ["IFS"], country: "Romania", shelfLife: "12 months", weight: "550g", incoterm: "EXW", imageUrl: "https://storage.googleapis.com/torg-cms-media/media/original_images/liquid-textile-care-fabric-softener-550g-product_wOMt0Nx.webp" },
  { id: 8, name: "Multivitamin + Zinc Gummies 50 gummies (150g)", price: "€2.58", moq: 7000, privateLabelMoq: 15000, category: "Multivitamin", certifications: [], country: "Poland", shelfLife: "18 months", weight: "50 gummies (150g)", incoterm: "EXW", imageUrl: "https://storage.googleapis.com/torg-cms-media/media/original_images/multivitamin-zinc-gummies-50-gummies-150g-product_Uh5qOxt.webp" },
];

// ============================================================================
// CATEGORY CARDS (Find Suppliers by Category)
// ============================================================================
const categories = [
  { name: "Olive Oil", count: 9507, icon: "droplet", color: "amber", href: "https://storage.googleapis.com/torg-cms-media/media/original_images/almonds-natural-200g-product_4JQB7ud.webp" },
  { name: "Tomato Sauce", count: 6832, icon: "soup", color: "red", href: "/category/tomato-sauce" },
  { name: "Pasta", count: 40483, icon: "cookie", color: "yellow", href: "/category/pasta" },
  { name: "Candy", count: 34793, icon: "candy", color: "pink", href: "/category/candy" },
  { name: "Frozen Meat", count: 11841, icon: "beef", color: "rose", href: "/category/frozen-meat" },
  { name: "Tea", count: 42640, icon: "leaf", color: "green", href: "/category/tea" },
  { name: "Coffee", count: 39845, icon: "coffee", color: "stone", href: "/category/coffee" },
  { name: "Cheese", count: 33097, icon: "cookie", color: "yellow", href: "/category/cheese" },
];

// ============================================================================
// TESTIMONIALS
// ============================================================================
const testimonials = [
  { name: "Jonas Meynert", title: "COO, Lanch", quote: "Three months of sourcing with agents and consultant got us only three quotes, all above our target price. With Torg, in just two weeks, we received 15 quotes from top manufacturers with the majority below our target price. Not only did we achieve great results, but due to Torg's efficient tools we decided against hiring a dedicated sourcing team and now do all our sourcing through Torg.", image: "https://usetorg.com/_next/image?url=%2Fimages%2Fhome-page%2Fjonas_meynert.jpeg&w=512&q=75", logo: "https://usetorg.com/_next/image?url=%2Fimages%2Fhome-page%2Flanch.png&w=512&q=75" },
  { name: "Jozef Fabo", title: "Head of Private Label, Terno", quote: "Thanks to Torg, we were able to launch our private label cereal brand in a record time of 6 weeks through their efficient tools and large network of quality suppliers. We also successfully submitted tenders across a wide range of categories from alcohol to bread and pasta and consistently received relevant introductions and competitive prices.", image: "https://usetorg.com/_next/image?url=%2Fimages%2Fhome-page%2Fjosef_fabo.png&w=512&q=75", logo: "https://usetorg.com/_next/image?url=%2Fimages%2Fhome-page%2Fterno.png&w=512&q=75" },
  { name: "Geoff Wilson", title: "President, Food Innovations", quote: "I have had great success using Torg in working with new suppliers and copackers. It's really simple to communicate with their chat feature and the Torg team is also great to work with whenever you have questions. I will continue to look for new manufacturers from Europe with Torg!", image: "https://usetorg.com/_next/image?url=%2Fimages%2Fhome-page%2Fgeoff_wilson.jpeg&w=512&q=75", logo: "https://usetorg.com/_next/image?url=%2Fimages%2Fhome-page%2Ffood_innovations.png&w=512&q=75" },
];

// ============================================================================
// MAIN COMPONENT
// ============================================================================
export default function HomePage() {
  const [hoveredContinent, setHoveredContinent] = useState("Asia");
  const [activeTab, setActiveTab] = useState<"buyer" | "seller">("buyer");
  const [searchTerm, setSearchTerm] = useState("");
  const categoryScrollRef = useRef<HTMLDivElement>(null);
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(true);

  const scrollCategory = (direction: "left" | "right") => {
    if (categoryScrollRef.current) {
      const scrollAmount = 300;
      categoryScrollRef.current.scrollBy({ left: direction === "left" ? -scrollAmount : scrollAmount, behavior: "smooth" });
    }
  };

  const checkScroll = () => {
    if (categoryScrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = categoryScrollRef.current;
      setShowLeftArrow(scrollLeft > 0);
      setShowRightArrow(scrollLeft + clientWidth < scrollWidth - 10);
    }
  };

  useEffect(() => {
    const container = categoryScrollRef.current;
    if (container) {
      container.addEventListener("scroll", checkScroll);
      checkScroll();
      return () => container.removeEventListener("scroll", checkScroll);
    }
  }, []);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case "droplet": return "💧";
      case "soup": return "🍲";
      case "cookie": return "🍪";
      case "candy": return "🍬";
      case "beef": return "🥩";
      case "leaf": return "🍃";
      case "coffee": return "☕";
      default: return "🍽️";
    }
  };

  return (
    <div className="min-h-screen overflow-hidden bg-white">

      {/* ===== HERO SECTION ===== */}
      <section className="relative overflow-hidden bg-[#E3F0FF] gradient-hero">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 left-10 w-72 h-72 bg-[#E3F0FF] rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-brandeis_blue/30 rounded-full blur-3xl"></div>
        </div>
        <div className="absolute inset-y-0 right-0 w-2/3 bg-gradient-to-l from-brandeis_blue/10 via-brandeis_blue/5 to-transparent pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#E3F0FF] to-transparent pointer-events-none"></div>
        <div className="container-wide relative section-padding max-w-6xl mx-auto px-4 py-16">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#E3F0FF]/50 backdrop-blur-sm border border-brandeis_blue/20 shadow-sm">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4 text-brandeis_blue"><path d="M16 7h6v6"></path><path d="m22 7-8.5 8.5-5-5L2 17"></path></svg>
                <span className="text-sm font-medium text-[#0166FF]">Trusted by 12K+ Businesses</span>
              </div>
              <h1 className="font-extrabold leading-tight text-[#060A5D] text-4xl md:text-5xl lg:text-6xl">Your Trusted Online <span className="text-[#0166FF]">Wholesale Marketplace</span></h1>
              <p className="text-lg md:text-xl text-[#060A5D] max-w-xl">Connect with verified manufacturers and suppliers worldwide. Get the best deals on bulk orders with secure transactions.</p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a href="https://app.usetorg.com/sign-up?type=Buyer&mode=Access%20-%20Signup" className="inline-flex items-center justify-center gap-2 font-semibold rounded-xl px-8 py-4 transition-all duration-200 bg-[#0166FF] text-white hover:bg-brandeis_blue/90 shadow-lg hover:shadow-xl">Start Buying <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg></a>
                <a href="https://app.usetorg.com/sign-up?type=Seller&mode=Access%20-%20Signup" className="inline-flex items-center justify-center gap-2 font-semibold rounded-xl px-8 py-4 transition-all duration-200 bg-[#E3F0FF] text-[#0166FF] border-2 border-[#0166FF] hover:border-[#0166FF] hover:text-[#0166FF]">Become a Seller</a>
              </div>
              <div className="flex items-center gap-8 pt-4">
                <div className="flex items-center gap-2"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5 text-brandeis_blue"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"></path></svg><span className="text-sm text-deep_navy/70">Secure Payments</span></div>
                <div className="flex items-center gap-2"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5 text-brandeis_blue"><circle cx="12" cy="12" r="10"></circle><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"></path><path d="M2 12h20"></path></svg><span className="text-sm text-deep_navy/70">Global Shipping</span></div>
              </div>
            </div>
            <div className="hidden lg:block relative">
              <div className="relative z-10 grid grid-cols-2 gap-4">
                <div className="space-y-4">
                  <div className="glass-card animate-float bg-white/80 backdrop-blur-sm rounded-lg p-4 shadow-md"><div className="text-3xl font-bold text-[#0166FF]">250K+</div><div className="text-sm text-[#060A5D]/60">Verified Suppliers</div></div>
                  <div className="glass-card bg-white/80 backdrop-blur-sm rounded-lg p-4 shadow-md"><div className="text-3xl font-bold text-[#060A5D]">100K+</div><div className="text-sm text-[#060A5D]/60">Products Listed</div></div>
                </div>
                <div className="space-y-4 pt-8">
                  <div className="glass-card bg-white/80 backdrop-blur-sm rounded-lg p-4 shadow-md"><div className="text-3xl font-bold text-[#060A5D]">7K+</div><div className="text-sm text-[#060A5D]/60">Requests for Information</div></div>
                  <div className="glass-card animate-float bg-white/80 backdrop-blur-sm rounded-lg p-4 shadow-md"><div className="text-3xl font-bold text-[#0166FF]">30K+</div><div className="text-sm text-[#060A5D]/60">Verified Buyers</div></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== THREE BENEFITS SECTION ===== */}
      <section className="px-4 py-16">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row justify-center items-center gap-12 md:gap-8">
            <div className="flex flex-col items-center text-center max-w-xs"><div className="w-20 h-20 rounded-full bg-gradient-to-br from-blue-100 to-blue-50 border-2 border-blue-200 flex items-center justify-center mb-6"><svg className="w-10 h-10 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path></svg></div><h3 className="font-bold text-lg mb-2">Verified Global Certifications</h3><p className="text-gray-600 text-sm">A wide range of products meets global standards such as BRCGS, IFS and FSSC 22000</p></div>
            <div className="flex flex-col items-center text-center max-w-xs"><div className="w-20 h-20 rounded-full bg-gradient-to-br from-blue-100 to-blue-50 border-2 border-blue-200 flex items-center justify-center mb-6"><svg className="w-10 h-10 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg></div><h3 className="font-bold text-lg mb-2">Low Wholesale Prices</h3><p className="text-gray-600 text-sm">Enjoy fair, transparent pricing designed to give your business the best value</p></div>
            <div className="flex flex-col items-center text-center max-w-xs"><div className="w-20 h-20 rounded-full bg-gradient-to-br from-blue-100 to-blue-50 border-2 border-blue-200 flex items-center justify-center mb-6"><svg className="w-10 h-10 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg></div><h3 className="font-bold text-lg mb-2">Sourcing Without the Wait</h3><p className="text-gray-600 text-sm">Get quotes fast. No endless follow-ups, just more time to scale your business</p></div>
          </div>
        </div>
      </section>

      {/* ===== FIND SUPPLIERS BY CATEGORY ===== */}
      <section className="px-4 py-16 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold text-[#060A5D] mb-4">Find Suppliers by Category</h2>
            <p className="text-lg text-[#060A5D]/70 max-w-2xl mx-auto mb-8">Browse and connect directly with verified suppliers across categories</p>
            <div className="max-w-xl mx-auto relative">
              <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input type="text" placeholder="Try &quot;energy drink&quot;" className="w-full pl-14 pr-4 py-4 text-base rounded-xl border border-gray-200 bg-white shadow-sm focus:border-brandeis_blue focus:ring-2 focus:ring-brandeis_blue/20 outline-none transition-all" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
            </div>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {categories.map((cat, idx) => (
              <a style={{ color: "#060A5D" }} key={idx} href={cat.href} className="group cursor-pointer bg-white rounded-xl p-5 border border-gray-100 hover:border-brandeis_blue/30 shadow-sm hover:shadow-md transition-all duration-300">
                <div className="flex items-center gap-4">
                  <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl bg-${cat.color}-500/10 text-${cat.color}-600 hover:bg-${cat.color}-500/20 transition-all duration-300`}>
                    <span className="text-2xl">{getIcon(cat.icon)}</span>
                  </div>
                  <div className="flex-1"><h3 className="font-semibold text-[#060A5D] group-hover:text-[#0166FF] transition-colors">{cat.name}</h3><p className="text-sm text-[#060A5D]/70">{cat.count.toLocaleString()} suppliers</p></div>
                  <FaChevronRight className="h-5 w-5 text-gray-400 group-hover:text-brandeis_blue group-hover:translate-x-1 transition-all" />
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ===== POPULAR PRODUCTS SECTION ===== */}
      <section className="px-4 py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="mb-12 flex items-center justify-between">
            <div><h2 className="text-3xl font-bold text-left text-deep_navy">Popular Products</h2><p className="text-lg text-deep_navy/70 mt-2">Trending items with the best bulk deals</p></div>
            <a className="group inline-flex items-center gap-2 text-brandeis_blue font-medium hover:text-deep_navy transition-colors" href="/wholesale/products">View All Products<FaChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" /></a>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {popularProducts.map((product) => (
              <div key={product.id} className="group relative bg-white/80 backdrop-blur-sm rounded-lg overflow-hidden shadow-[0px_1px_4px_1px_#6787AD10] hover:shadow-[0px_2px_8px_2px_#6787AD15] transition-all duration-300 flex flex-col h-full">
                <div className="relative overflow-hidden w-full h-[200px] bg-gray-50">
                  <a href={`/products/${product.name.toLowerCase().replace(/\s+/g, '-')}`} className="block h-full w-full">
                    <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover object-center transition-transform duration-200 group-hover:scale-[1.02]" />
                  </a>
                </div>
                <div className="flex flex-col flex-1 p-4 gap-2">
                  <h3 className="text-lg font-semibold text-gray-900 line-clamp-2"><a href="#" className="hover:text-blue-600 transition-colors">{product.name}</a></h3>
                  <p className="text-xl font-bold text-blue-600">{product.price}</p>
                  <div className="text-sm text-gray-600 mb-2"><div>MOQ: {product.moq.toLocaleString()} units</div><div>Private Label: {product.privateLabelMoq.toLocaleString()} units</div></div>
                  <div className="flex flex-wrap gap-1 mb-4">
                    {product.certifications.map(cert => (<div key={cert} className="inline-flex items-center gap-1 bg-transparent text-blue-600 border border-blue-200 px-2 py-1 rounded-full text-xs"><svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path></svg>{cert}</div>))}
                    <div className="inline-flex items-center gap-1 bg-transparent text-blue-600 border border-blue-200 px-2 py-1 rounded-full text-xs"><svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd"></path></svg>{product.country}</div>
                    <div className="inline-flex items-center gap-1 bg-transparent text-blue-600 border border-blue-200 px-2 py-1 rounded-full text-xs"><svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd"></path></svg>{product.shelfLife}</div>
                    <div className="inline-flex items-center gap-1 bg-transparent text-blue-600 border border-blue-200 px-2 py-1 rounded-full text-xs"><svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z"></path></svg>{product.weight}</div>
                    <div className="inline-flex items-center gap-1 bg-transparent text-blue-600 border border-blue-200 px-2 py-1 rounded-full text-xs"><svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path d="M8.433 7.418c.155-.103.346-.196.567-.267v1.698a2.305 2.305 0 01-.567-.267C8.07 8.34 8 8.114 8 8c0-.114.07-.34.433-.582zM11 12.849v-1.698c.22.071.412.164.567.267.364.243.433.468.433.582 0 .114-.07.34-.433.582a2.305 2.305 0 01-.567.267z"></path><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-13a1 1 0 10-2 0v.092a4.535 4.535 0 00-1.676.662C6.602 6.234 6 7.009 6 8c0 .99.602 1.765 1.324 2.246.48.32 1.054.545 1.676.662v1.941c-.391-.127-.68-.317-.843-.504a1 1 0 10-1.51 1.31c.562.649 1.413 1.076 2.353 1.253V15a1 1 0 102 0v-.092a4.535 4.535 0 001.676-.662C13.398 13.766 14 12.991 14 12c0-.99-.602-1.765-1.324-2.246A4.535 4.535 0 0011 9.092V7.151c.391.127.68.317.843.504a1 1 0 101.511-1.31c-.563-.649-1.413-1.076-2.354-1.253V5z" clipRule="evenodd"></path></svg>EXW</div>
                  </div>
                  <div className="absolute top-2 right-2 z-10"><div className="flex flex-wrap gap-1"><a href={`/wholesale/${product.category.toLowerCase().replace(/\s+/g, '-')}`} className="inline-flex items-center rounded-full font-medium px-2 py-1 text-xs cursor-pointer hover:opacity-80 transition-opacity" style={{ backgroundColor: "white", color: "#06b1fa", borderColor: "#06b1fa", borderWidth: "1px", borderStyle: "solid" }}>{product.category}</a></div></div>
                  <div className="mb-3"><div className="flex items-center gap-2 mb-1"><label className="text-sm font-medium text-gray-700">Quantity (units):</label></div><div className="flex items-center gap-2"><button disabled className="rounded-full font-semibold text-sm border w-6 h-6 flex items-center justify-center bg-gray-100 text-gray-400 border-gray-300 cursor-not-allowed"><svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 12H4"></path></svg></button><input type="number" className="border rounded p-2 w-20 text-center text-sm" defaultValue={product.moq} /><button className="bg-white text-blue-600 rounded-full hover:bg-gray-100 font-semibold text-sm border border-blue-600 w-6 h-6 flex items-center justify-center"><svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"></path></svg></button></div></div>
                  <a href={`https://app.usetorg.com/sign-up?type=Buyer&mode=Access%20-%20Signup&offer_product_id=${product.id}&quantity=${product.moq}`} className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium h-9 px-3 w-full mt-auto bg-gradient-primary text-primary-foreground shadow-card hover:shadow-elevated hover:-translate-y-0.5 transition-all group/btn">Submit Request<FaArrowRight className="ml-1.5 h-3.5 w-3.5 transition-base group-hover/btn:translate-x-0.5" /></a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== THOUSANDS OF BUYERS CHOOSE TORG ===== */}
      <div className="flex bg-white flex-col gap-8 w-full px-4 items-center mb-16 md:mb-24 mt-16">
        <div className=" bg-white flex gap-2 items-center w-full max-w-6xl border-[#2267F6] border-[2px] rounded-[30px]">
          <div className="relative w-[50%] h-[300px]"><img src="https://usetorg.com/_next/image?url=%2Fimages%2Fhome-page%2Fcompanies_header.png&w=1080&q=75" alt="Process" className="absolute inset-0 w-full h-full object-contain" /></div>
          <div className="relative w-[50%] max-w-[20rem] flex gap-2"><h2 className="text-[#2267F6] align-text-top text-[2rem] md:text-[2rem]">Thousands of buyers choose <span className="min-w-[8rem] h-[4rem] top-[20%] overflow-hidden relative inline-block"><img src="https://usetorg.com/cp-assets/images/new-header-logo.png" alt="Process" className="absolute inset-0 w-full h-full object-contain" /></span></h2></div>
        </div>
      </div>

      {/* ===== WHY BUYERS TRUST TORG (Testimonials) ===== */}
      <div className="mb-16 md:mb-24">
        <section className="w-full flex flex-col justify-center items-center gap-8">
          <h2 className="font-bold text-3xl md:text-4xl lg:text-5xl mx-auto text-center bg-clip-text text-transparent bg-gradient-to-r from-[#2267F6] to-[#02082E]">Why buyers trust Torg</h2>
          <div className="w-full flex flex-row justify-between flex-wrap items-stretch px-6 gap-x-4 gap-y-6">
            {testimonials.map((t, idx) => (
              <div key={idx} className="flex flex-col border-2 border-brandeis_blue rounded-3xl py-10 px-4 sm:px-8 w-auto max-w-sm gap-6 mx-auto">
                <div className="flex flex-col justify-between items-center gap-4 flex-1">
                  <img src={t.image} alt={t.name} className="h-auto max-w-[200px] rounded-3xl" />
                  <div className="flex flex-col justify-between gap-4 flex-1">
                    <q className="text-base opacity-80 flex-1 text-[#02082E]">{t.quote}</q>
                    <div className="flex flex-row justify-between gap-2 flex-1 items-end">
                      <div className="flex flex-col gap-2 sm:gap-4"><div className="font-bold text-lg sm:text-2xl text-[#02082E]">{t.name}</div><div className="text-base sm:text-lg text-[#02082E]">{t.title}</div></div>
                      <img src={t.logo} alt="logo" className="h-auto w-auto bg-contain max-w-[40%] sm:max-w-[175px] max-h-[50px]" />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* ===== SOURCE AND SELL WITH CONFIDENCE ===== */}
      <section className="section-padding bg-sky_blue/30 py-16 bg-[#EBF7FF]">
        <div className="container-wide max-w-6xl mx-auto px-4">
          <div className="text-center text-[#02082E] mb-12"><h2 className="text-3xl md:text-4xl font-bold mb-4">Source and Sell with Confidence</h2><p className="text-lg text-[#02082E]/70 max-w-2xl mx-auto">One platform for trusted suppliers, great deals, and faster wholesale sourcing</p></div>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="relative overflow-hidden rounded-2xl bg-[#061169] p-8 md:p-10 text-white"><div className="absolute top-0 right-0 w-64 h-64 bg-brandeis_blue/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div><div className="relative z-10"><div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-brandeis_blue/20 mb-6"><FaStore className="h-7 w-7 text-light_blue" /></div><h3 className="text-2xl md:text-3xl font-bold mb-3 text-white">Become a Seller</h3><p className="text-white/70 mb-6 max-w-md">Reach thousands of buyers worldwide. List your products and grow your wholesale business with our global marketplace.</p><ul className="space-y-2 mb-8"><li className="flex items-center gap-2 text-sm"><span className="w-5 h-5 rounded-full bg-brandeis_blue/30 flex items-center justify-center text-light_blue text-xs">✓</span>Free to list your products</li><li className="flex items-center gap-2 text-sm"><span className="w-5 h-5 rounded-full bg-brandeis_blue/30 flex items-center justify-center text-light_blue text-xs">✓</span>Dedicated seller dashboard</li><li className="flex items-center gap-2 text-sm"><span className="w-5 h-5 rounded-full bg-brandeis_blue/30 flex items-center justify-center text-light_blue text-xs">✓</span>Global buyer network access</li></ul><a href="https://app.usetorg.com/sign-up?type=Seller&mode=Access%20-%20Signup" className="inline-flex items-center justify-center gap-2 font-semibold rounded-xl px-8 py-4 transition-all duration-200 bg-brandeis_blue text-white hover:bg-brandeis_blue/90 shadow-lg hover:shadow-xl">Start Selling Today<FaArrowRight className="h-5 w-5" /></a></div></div>
            <div className="relative overflow-hidden rounded-2xl bg-white border text-black border-gray-200 p-8 md:p-10 shadow-lg"><div className="absolute top-0 right-0 w-64 h-64 bg-brandeis_blue/10  text-black rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div><div className="relative z-10"><div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-brandeis_blue/10 mb-6"><FaShoppingBag className="h-7 w-7 text-brandeis_blue" /></div><h3 className="text-2xl md:text-3xl font-bold text-deep_navy mb-3">Register as Buyer</h3><p className="text-deep_navy/60 mb-6 max-w-md">Connect with verified manufacturers and get quotes in record time. Start sourcing smarter and faster today.</p><ul className="space-y-2 mb-8"><li className="flex items-center gap-2 text-sm text-deep_navy"><span className="w-5 h-5 rounded-full bg-brandeis_blue/20 flex items-center justify-center text-brandeis_blue text-xs">✓</span>Exclusive wholesale discounts</li><li className="flex items-center gap-2 text-sm text-deep_navy"><span className="w-5 h-5 rounded-full bg-brandeis_blue/20 flex items-center justify-center text-brandeis_blue text-xs">✓</span>Buyer protection guarantee</li><li className="flex items-center gap-2 text-sm text-deep_navy"><span className="w-5 h-5 rounded-full bg-brandeis_blue/20 flex items-center justify-center text-brandeis_blue text-xs">✓</span>Flexible payment options</li><li className="flex items-center gap-2 text-sm text-deep_navy"><span className="w-5 h-5 rounded-full bg-brandeis_blue/20 flex items-center justify-center text-brandeis_blue text-xs">✓</span>AI buyer–supplier matching</li></ul><a href="https://app.usetorg.com/sign-up?type=Buyer&mode=Access%20-%20Signup" className="inline-flex items-center justify-center gap-2 font-semibold rounded-xl px-8 py-4 transition-all duration-200 bg-brandeis_blue text-white hover:bg-brandeis_blue/90 shadow-lg hover:shadow-xl">Create Buyer Account<FaArrowRight className="h-5 w-5" /></a></div></div>
          </div>
        </div>
      </section>

      {/* ===== SHOP BY CATEGORY HORIZONTAL SCROLL ===== */}
      <section className="px-4 py-16">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold mb-8 text-left text-[#02082E]">Shop by Category</h2>
          <div className="flex flex-wrap justify-start text-[#02082E] gap-3 mb-8">
            {["Almonds", "Apple Cider Vinegar", "Asian Food", "Asian Noodles", "Asian Snacks", "Baked Beans", "Bakery", "Baking Ingredients", "Baking Mixes", "Baking", "Balsamic Vinegar", "Barbecue Sauce", "Beans", "Beveragess", "Beverages", "Biscuits", "Bouillon", "Bread Crumbs", "Breadsticks", "Bread"].map(cat => <button key={cat} className="font-medium px-5 py-2.5 rounded-full transition-all duration-200 border text-sm bg-white text-deep_navy/80 border-gray-200 shadow-sm hover:shadow-md hover:border-brandeis_blue hover:text-brandeis_blue">{cat}</button>)}
            <button className="md:hidden font-medium px-5 py-2.5 rounded-full transition-all duration-200 border text-sm bg-deep_navy text-black border-deep_navy shadow-sm hover:shadow-md">View All Categories (20)</button>
          </div>
          <div className="relative mt-8">
            {showLeftArrow && <button onClick={() => scrollCategory("left")} className="absolute left-0 top-1/2 -translate-y-1/2 translate-x-4 z-10 w-10 h-10 rounded-full bg-white shadow-lg border border-gray-200 flex items-center justify-center hover:bg-gray-50 transition-colors"><FaChevronLeft className="w-5 h-5 text-deep_navy" /></button>}
            <div ref={categoryScrollRef} className="grid grid-flow-col gap-6 overflow-x-auto hide-scrollbar scroll-smooth pb-4 transition-all duration-500 ease-in-out" style={{ scrollbarWidth: "none", msOverflowStyle: "none", gridAutoColumns: "max(250px, 24%)" }}>
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((_, idx) => (
                <div key={idx} className="h-full">
                  <div className="group relative bg-white/80 backdrop-blur-sm rounded-lg overflow-hidden shadow-[0px_1px_4px_1px_#6787AD10] hover:shadow-[0px_2px_8px_2px_#6787AD15] transition-all duration-300 flex flex-col h-full">
                    <div className="relative overflow-hidden w-full h-[200px] bg-gray-50"><a className="block h-full w-full" href="/wholesale/snacks"><div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-orange-50 to-orange-100 text-gray-500"><div className="text-3xl mb-1">🧺</div><p className="text-xs font-medium">Image unavailable</p></div></a></div>
                    <div className="flex flex-col flex-1 p-4 gap-2">
                      <h3 className="text-lg font-semibold text-[#02082E] line-clamp-2"><a className="hover:text-blue-600 transition-colors" href="/wholesale/snacks">Almonds Natural 200g</a></h3>
                      <p className="text-xl font-bold text-[#02082E]">€3.00</p>
                      <div className="text-sm text-[#02082E]/60 mb-2"><div>MOQ: 20000 units</div><div>Private Label: 40000 units</div></div>
                      <div className="flex flex-wrap gap-1 mb-4">
                        <div className="inline-flex items-center gap-1 bg-transparent text-blue-600 border border-blue-200 px-2 py-1 rounded-full text-xs"><svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path></svg>IFS</div>
                        <div className="inline-flex items-center gap-1 bg-transparent text-blue-600 border border-blue-200 px-2 py-1 rounded-full text-xs"><svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd"></path></svg>USA</div>
                        <div className="inline-flex items-center gap-1 bg-transparent text-blue-600 border border-blue-200 px-2 py-1 rounded-full text-xs"><svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z"></path></svg>200g</div>
                        <div className="inline-flex items-center gap-1 bg-transparent text-blue-600 border border-blue-200 px-2 py-1 rounded-full text-xs"><svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path d="M8.433 7.418c.155-.103.346-.196.567-.267v1.698a2.305 2.305 0 01-.567-.267C8.07 8.34 8 8.114 8 8c0-.114.07-.34.433-.582zM11 12.849v-1.698c.22.071.412.164.567.267.364.243.433.468.433.582 0 .114-.07.34-.433.582a2.305 2.305 0 01-.567.267z"></path><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-13a1 1 0 10-2 0v.092a4.535 4.535 0 00-1.676.662C6.602 6.234 6 7.009 6 8c0 .99.602 1.765 1.324 2.246.48.32 1.054.545 1.676.662v1.941c-.391-.127-.68-.317-.843-.504a1 1 0 10-1.51 1.31c.562.649 1.413 1.076 2.353 1.253V15a1 1 0 102 0v-.092a4.535 4.535 0 001.676-.662C13.398 13.766 14 12.991 14 12c0-.99-.602-1.765-1.324-2.246A4.535 4.535 0 0011 9.092V7.151c.391.127.68.317.843.504a1 1 0 101.511-1.31c-.563-.649-1.413-1.076-2.354-1.253V5z" clipRule="evenodd"></path></svg>EXW</div>
                      </div>
                      <div className="absolute top-2 right-2 z-10"><div className="flex flex-wrap gap-1"><a href="/wholesale/snacks" className="inline-flex items-center rounded-full font-medium px-2 py-1 text-xs cursor-pointer hover:opacity-80 transition-opacity" style={{ backgroundColor: "white", color: "#06b1fa", borderColor: "#06b1fa", borderWidth: "1px", borderStyle: "solid" }}>Snacks</a></div></div>
                      <div className="mb-3"><div className="flex items-center gap-2 mb-1"><label className="text-sm font-medium text-gray-700">Quantity (units):</label></div><div className="flex items-center gap-2"><button disabled className="rounded-full font-semibold text-sm border w-6 h-6 flex items-center justify-center bg-gray-100 text-gray-400 border-gray-300 cursor-not-allowed"><svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 12H4"></path></svg></button><input type="number" className="border rounded p-2 w-20 text-center text-sm" defaultValue="20000" /><button className="bg-white text-blue-600 rounded-full hover:bg-gray-100 font-semibold text-sm border border-blue-600 w-6 h-6 flex items-center justify-center"><svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"></path></svg></button></div></div>
                      <a href="/signup?type=Buyer&mode=Access%20-%20Signup&offer_product_id=94290&quantity=20000" className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium h-9 px-3 w-full mt-auto bg-gradient-primary text-primary-foreground shadow-card hover:shadow-elevated hover:-translate-y-0.5 transition-all group/btn">Submit Request<FaArrowRight className="ml-1.5 h-3.5 w-3.5 transition-base group-hover/btn:translate-x-0.5" /></a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            {showRightArrow && <button onClick={() => scrollCategory("right")} className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10 w-10 h-10 rounded-full bg-white shadow-lg border border-gray-200 flex items-center justify-center hover:bg-gray-50 transition-colors"><FaChevronRight className="w-5 h-5 text-deep_navy" /></button>}
            <div className="mt-6 ml-2 flex justify-start"><a className="group inline-flex items-center gap-2 text-brandeis_blue font-medium hover:text-deep_navy transition-colors" href="/wholesale/products">View All Products<FaChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" /></a></div>
          </div>
        </div>
      </section>

      {/* ===== BUILT TO HELP YOU SOURCE SMARTER ===== */}
      <section className="px-4 py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div><h2 className="font-bold mb-4"><span className="block text-5xl text-[#02082E]">Built to Help You</span><span className="block text-6xl text-[#2267F6]">Source Smarter</span></h2><ul className="space-y-3 text-md"><li className="flex items-start gap-3"><span className="text-brandeis_blue font-bold">✓</span><span className="text-[#02082E]/80">Thousands of products across 150+ categories</span></li><li className="flex items-start gap-3"><span className="text-brandeis_blue font-bold">✓</span><span className="text-[#02082E]/80">Fast ordering with a simple process</span></li><li className="flex items-start gap-3"><span className="text-brandeis_blue font-bold">✓</span><span className="text-[#02082E]/80">Quality checked products at best prices</span></li><li className="flex items-start gap-3"><span className="text-brandeis_blue font-bold">✓</span><span className="text-[#02082E]/80">Fair, transparent pricing every time</span></li><li className="flex items-start gap-3"><span className="text-brandeis_blue font-bold">✓</span><span className="text-[#02082E]/80">Trusted sourcing agent ready to assist</span></li></ul></div>
            <div className="bg-white rounded-2xl shadow-lg border-2 border-[#A7C4FF] p-5 relative pt-12 h-[380px]">
              <div className="absolute left-1/2 -translate-x-1/2 -top-7 z-10"><div className="flex items-center gap-2 bg-white border-[#02082E] border-2 rounded-full px-3 py-2 shadow-md"><div className="relative w-10 h-10"><img src="https://usetorg.com/_next/image?url=%2Fimages%2Fsofia_black_border.png&w=64&q=75" alt="Sofia" className="w-full h-full object-contain" /></div><div className="flex flex-col leading-tight"><span className="text-[#02082E] text-sm font-bold">Matched By</span><div className="flex items-center gap-1"><span className="text-[#2267F6] text-sm font-bold">Sofia</span><img src="/icons/AI_Icon.svg" alt="AI" width="14" height="14" /></div></div></div></div>
              <div className="mb-4"><div className="flex items-center border-2 border-[#2267F6] rounded-full px-4 py-2.5 bg-white"><div className="flex-1 text-[#2267F6] font-semibold text-sm truncate"><span className="inline-block w-0.5 h-4 bg-[#2267F6] ml-0.5 align-middle opacity-0"></span></div><div className="bg-[#2267F6] text-white p-2 rounded-full flex-shrink-0 flex items-center justify-center"><svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg></div></div></div>
              <div className="transition-all duration-500 opacity-0 translate-y-4 pointer-events-none absolute"><div className="text-[#2267F6] text-lg font-bold mb-3">47 suppliers found</div><div className="border border-[#A7C4FF] rounded-xl p-4 bg-white"><div className="flex gap-3 mb-3"><div className="w-14 h-14 border border-[#A7C4FF] rounded-lg overflow-hidden bg-gray-50 flex items-center justify-center flex-shrink-0"><img src="/homepage_suppliers/Pesto/clas.png" alt="OLIO CARLI S.P.A." width="48" height="48" className="object-contain" /></div><div className="flex-1 min-w-0"><h3 className="text-sm font-bold text-gray-900 truncate">OLIO CARLI S.P.A.</h3><div className="flex items-center text-xs text-gray-500 gap-1 mb-1"><svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>Italy</div><p className="text-xs text-gray-600 line-clamp-2">Historic Italian olive oil producer since 1911, offering premium extra virgin olive oils with organic certification and direct-to-business wholesale options.</p></div></div><div className="border border-[#A7C4FF] rounded-lg p-3 bg-[#F9FBFE]"><div className="flex items-center gap-2 mb-1"><img src="/icons/AI_Icon.svg" alt="AI" width="16" height="16" /><span className="font-bold text-[#2267F6] text-xs">Highly Relevant</span><span className="text-xs text-gray-400 ml-auto">1/47</span></div><p className="text-xs text-gray-600 leading-relaxed">Olio Carli is a top match due to their organic certification, European location, and 100+ years of olive oil expertise.</p></div></div></div>
              <div className="flex flex-col items-center justify-center py-12 text-gray-400"><div className="relative w-16 h-16 mb-3 opacity-50"><img src="https://usetorg.com/_next/image?url=%2Fhomepage_suppliers%2FPesto%2Fclas.png&w=96&q=75" alt="Sofia" className="w-full h-full object-contain" /></div><span className="text-sm">Scroll to see Sofia in action</span></div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== HOW BULK ORDERING WORKS ON TORG ===== */}
      <section className="section-padding bg-linear-to-br from-[#02082E] to-[#0A0F4A] py-16">
        <div className="container-wide max-w-6xl mx-auto px-4">
          <div className="text-center mb-16"><h2 className="text-3xl md:text-4xl font-bold mb-4 text-[#02082E]">How Bulk Ordering Works on Torg</h2><p className="text-lg text-white/70 max-w-2xl mx-auto">Simple, secure, and efficient procurement process</p></div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
            {[
              { icon: FaSearch, title: "Search Products or Post a Request", desc: "Browse thousands of food & beverage products or share exactly what you need. From private-label goods to bulk orders, you'll find options in seconds." },
              { icon: FaFileAlt, title: "Request Samples & Place Order", desc: "Request samples to test quality, then confirm your order on Torg. The marketplace ensures the process is fast, transparent, and secure." },
              { icon: FaTruck, title: "Receive Shipment", desc: "Track your order in real-time. Our logistics partners ensure safe and timely delivery worldwide." }
            ].map((step, idx) => {
              const Icon = step.icon;
              return (
                <div key={idx} className="relative text-center">
                  {idx < 4 && <div className="hidden lg:block absolute top-10 left-[60%] w-[80%] h-0.5 bg-white/20"></div>}
                  <div className="relative inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-brandeis_blue/20 mb-6"><Icon className="h-8 w-8 text-light_blue" /><span className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-brandeis_blue text-white text-sm font-bold flex items-center justify-center">{idx + 1}</span></div>
                  <h3 className="text-xl font-semibold mb-3 text-gray-100">{step.title}</h3>
                  <p className="text-gray-100 text-sm leading-relaxed">{step.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===== TOP PRODUCT SEARCHES ===== */}
      <section className="px-4 py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-3 text-[#02082E] mb-8"><FaChartLine className="w-8 h-8 text-brandeis_blue" /><h2 className="text-3xl font-bold text-deep_navy">Top Product Searches</h2></div>
          <div className="flex flex-wrap justify-start text-[#02082E] gap-3">
            {["Buy Pesto Wholesale", "Buy Sauce Wholesale", "Buy Condiments Wholesale", "Buy Salad Dressing Wholesale", "Buy Tortillas Wholesale", "Buy Bakery Wholesale", "Buy Tortilla Chips Wholesale", "Buy Chips Wholesale", "Buy Snacks Wholesale", "Buy Pasta Wholesale", "Buy Spaghetti Wholesale", "Buy Noodles Wholesale", "Buy Macaroni Wholesale", "Buy Vinegar Wholesale", "Buy Apple Cider Vinegar Wholesale", "Buy White Wine Vinegar Wholesale", "Buy Balsamic Vinegar Wholesale", "Buy Organic Food Wholesale", "Buy Ketchup Wholesale", "Buy Canned Food Wholesale"].map(term => <a key={term} href={`/wholesale/${term.toLowerCase().replace(/\s+/g, '-')}`} className="bg-white border border-gray-200 text-deep_navy/80 px-4 py-2 rounded-full text-sm font-medium shadow-sm hover:shadow-md hover:border-brandeis_blue hover:text-brandeis_blue transition-all duration-200">{term}</a>)}
          </div>
        </div>
      </section>

      {/* ===== CONNECT WITH VERIFIED MANUFACTURERS ===== */}
      <section className="px-4 py-16">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold mb-8 text-left text-[#02082E]">Connect with Verified Manufacturers</h2>
          <div className="flex flex-wrap justify-start text-[#02082E] gap-3">
            {["Abbaye Cheeses", "Abondance", "Acacia Honeys From Jura", "Acai", "Acar", "Acidic Apples", "Additive Free", "Agar Agar", "Agata Potatoes", "Agnolotti", "Aioli", "Alaska Pollock", "Albacore", "Alcohol-Free Cocktails", "Ale", "Ales", "Alfajores", "Alfalfa Sprouts", "Algerian Sauces", "Aligots"].map(m => <a key={m} href={`/category/${m.toLowerCase().replace(/\s+/g, '-')}`} className="bg-white border border-gray-200 text-deep_navy/80 px-4 py-2 rounded-full text-sm font-medium shadow-sm hover:shadow-md hover:border-brandeis_blue hover:text-brandeis_blue transition-all duration-200">{m}</a>)}
          </div>
        </div>
      </section>

    </div>
  );
}