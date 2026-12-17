// src/components/layout/Footer.tsx
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { FaLinkedinIn, FaFacebookF } from "react-icons/fa";

export default function Footer() {
  const [config, setConfig] = useState({
    companyName: "Foodbevmart Inc.",
    contactEmail: "contact@foodbevmart.invalid",
  });

  useEffect(() => {
    const fetchConfig = async () => {
      try {
        const res = await fetch("/api/admin/config");
        if (res.ok) {
          const data = await res.json();
          if (data.config) {
            setConfig({
              companyName: data.config.companyName || "Foodbevmart Inc.",
              contactEmail: data.config.contactEmail || "contact@foodbevmart.invalid",
            });
          }
        }
      } catch (err) {
        console.error("Failed to load footer config:", err);
      }
    };
    fetchConfig();
  }, []);

  return (
    <footer className="bg-[#060A5D] text-white pt-16 pb-8 overflow-hidden ">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-12 mb-16 text-sm">
          {/* Logo and Contact Section */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="relative flex h-8 w-8 items-center justify-center">
                <div className="absolute left-0 top-0 h-4 w-8 bg-[#0066FF]"></div>
                <div className="absolute left-0 top-4 h-4 w-4 bg-[#0033FF]"></div>
              </div>
              <span className="text-3xl font-bold tracking-tight">Foodbevmart</span>
            </Link>
            <p className="mb-8 text-[15px]">{config.companyName} — Procurement made simple.</p>

            <div className="flex items-center gap-3 mb-10">
              <Link href="#" className="flex h-10 w-10 items-center justify-center rounded-full bg-[#0066FF] hover:bg-[#0052cc] transition-colors">
                <FaLinkedinIn className="h-5 w-5" fill="currentColor" />
              </Link>
              <Link href="#" className="flex h-10 w-10 items-center justify-center rounded-full bg-[#0066FF] hover:bg-[#0052cc] transition-colors">
                <FaFacebookF className="h-5 w-5" fill="currentColor" />
              </Link>
              <Link href="#" className="flex h-10 w-10 items-center justify-center rounded-full bg-[#0066FF] hover:bg-[#0052cc] transition-colors text-xl font-serif italic">
                X
              </Link>
              <Link href="#" className="flex items-center justify-center gap-[2px] h-10 w-10 rounded-full hover:opacity-80 transition-opacity">
                <div className="h-5 w-5 rounded-full bg-[#0066FF]"></div>
                <div className="h-5 w-2 rounded-full bg-[#0066FF]"></div>
              </Link>
            </div>

            <div>
              <p className="mb-1 text-[15px]">We&apos;d love to hear from you.</p>
              <a href={`mailto:${config.contactEmail}`} className="text-[#0066FF] font-medium text-[15px] hover:underline">
                {config.contactEmail}
              </a>
            </div>
          </div>


          {/* Services & Tools */}
          <div>
            <h3 className="font-bold text-[13px] tracking-wider mb-5 uppercase">Services</h3>
            <ul className="space-y-4 mb-10">
              <li><Link href="/lp/procurement-consulting" className="hover:text-gray-300 transition-colors">Procurement Consulting</Link></li>
              <li><Link href="/lp/product-sourcing-agent" className="hover:text-gray-300 transition-colors">Sourcing Agent</Link></li>
              <li><Link href="/lp/oem-procurement-consulting" className="hover:text-gray-300 transition-colors">OEM Procurement<br />Consulting</Link></li>
            </ul>

            <h3 className="font-bold text-[13px] tracking-wider mb-5 uppercase">Tools</h3>
            <ul className="space-y-4">
              <li><Link href="/tool/lead-time-calculator" className="hover:text-gray-300 transition-colors">Lead Time Calculator</Link></li>
              <li><Link href="/tool/reorder-point-calculator" className="hover:text-gray-300 transition-colors">Reorder Point Calculator</Link></li>
              <li><Link href="/tool/safety-stock-calculator" className="hover:text-gray-300 transition-colors">Safety Stock Calculator</Link></li>
            </ul>
          </div>

          {/* Discover Torg */}
          <div>
            <h3 className="font-bold text-[13px] tracking-wider mb-5 uppercase">Discover<br />Foodbevmart</h3>
            <ul className="space-y-4">
              <li><Link href="/buyers" className="hover:text-gray-300 transition-colors">For Buyers</Link></li>
              <li><Link href="/suppliers" className="hover:text-gray-300 transition-colors">For<br />Suppliers</Link></li>
              <li><Link href="/pricing" className="hover:text-gray-300 transition-colors">Pricing</Link></li>
              <li><Link href="/about" className="hover:text-gray-300 transition-colors">About Us</Link></li>
              <li><Link href="/blog" className="hover:text-gray-300 transition-colors">Blog Posts</Link></li>
            </ul>
          </div>

          {/* Top Countries */}
          <div>
            <h3 className="font-bold text-[13px] tracking-wider mb-5 uppercase">Top Countries for<br />Private Label</h3>
            <ul className="space-y-4">
              <li><Link href="/private-label/italy" className="hover:text-gray-300 transition-colors">Private Label Italy</Link></li>
              <li><Link href="/private-label/germany" className="hover:text-gray-300 transition-colors">Private Label<br />Germany</Link></li>
              <li><Link href="/private-label/netherlands" className="hover:text-gray-300 transition-colors">Private Label<br />Netherlands</Link></li>
              <li><Link href="/private-label/poland" className="hover:text-gray-300 transition-colors">Private Label Poland</Link></li>
              <li><Link href="/private-label" className="hover:text-gray-300 transition-colors">See all</Link></li>
            </ul>
          </div>

          {/* Featured Categories */}
          <div className="lg:col-span-1">
            <h3 className="font-bold text-[13px] tracking-wider mb-2 uppercase">Featured Categories</h3>
            <p className="text-[12px] text-gray-300 mb-5 max-w-[200px]">A glimpse into our diverse range of 5000+ categories.</p>
            <div className="flex gap-8">
              <ul className="space-y-4 whitespace-nowrap">
                <li><Link href="/category/tomato-sauce" className="hover:text-gray-300 transition-colors">Tomato Sauce</Link></li>
                <li><Link href="/category/pasta" className="hover:text-gray-300 transition-colors">Pasta</Link></li>
                <li><Link href="/category/cereal-bars" className="hover:text-gray-300 transition-colors mt-8 block">Cereal Bars</Link></li>
                <li><Link href="/category/frozen-meat" className="hover:text-gray-300 transition-colors">Frozen Meat</Link></li>
                <li><Link href="/category/organic" className="hover:text-gray-300 transition-colors">Organic</Link></li>
                <li><Link href="/category/sauces" className="hover:text-gray-300 transition-colors">Sauces</Link></li>
                <li><Link href="/category/frozen-noodles" className="hover:text-gray-300 transition-colors">Frozen Noodles</Link></li>
              </ul>
              <ul className="space-y-4 whitespace-nowrap">
                <li><Link href="/category/sunflower-oil" className="hover:text-gray-300 transition-colors">Sunflower Oil</Link></li>
                <li><Link href="/category/extra-virgin-olive-oil" className="hover:text-gray-300 transition-colors leading-tight block">Extra Virgin Olive<br />Oil</Link></li>
                <li><Link href="/category/juice" className="hover:text-gray-300 transition-colors">Juice</Link></li>
                <li><Link href="/category/vegan" className="hover:text-gray-300 transition-colors">Vegan</Link></li>
                <li><Link href="/category/gummy" className="hover:text-gray-300 transition-colors">Gummy</Link></li>
                <li><Link href="/category/bagel" className="hover:text-gray-300 transition-colors">Bagel</Link></li>
                <li><Link href="/category/wet-cat-food" className="hover:text-gray-300 transition-colors">Wet Cat Food</Link></li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/20 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-[13px]">
          <p>
            Copyright@2024 Foodbevmart - All rights reserved
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <Link href="/legals" className="hover:text-gray-300 transition-colors">Terms & Conditions</Link>
            <Link href="/privacy" className="hover:text-gray-300 transition-colors">Privacy Policy</Link>
            <Link href="/careers" className="hover:text-gray-300 transition-colors">Careers</Link>
            <Link href="/imprint" className="hover:text-gray-300 transition-colors">Imprint</Link>
            <Link href="/sitemap" className="hover:text-gray-300 transition-colors">Sitemap</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
