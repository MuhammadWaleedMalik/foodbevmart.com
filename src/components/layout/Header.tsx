// src/components/layout/Header.tsx
"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "@/context/AppContext";

const topCategories = [
  { name: "Alcoholic Beverages", href: "/category/alcoholic-beverages" },
  { name: "Appetisers & Snacks", href: "/category/appetisers-snacks" },
  { name: "Bakery", href: "/category/bakery" },
  { name: "Condiments & Sauces", href: "/category/condiments-sauces" },
  { name: "Cooking & Baking Ingredients", href: "/category/cooking-baking-ingredients" },
  { name: "Dairy Products", href: "/category/dairy-products" },
  { name: "Dips & Spreads", href: "/category/dips-spreads" },
  { name: "Fruit & Vegetables", href: "/category/fruit-vegetables" },
  { name: "Grain, Rice & Cereals", href: "/category/grain-rice-cereals" },
  { name: "Nuts & Seeds", href: "/category/nuts-seeds" },
];

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileCategoryOpen, setMobileCategoryOpen] = useState(false);
  const { user, logout } = useAuth();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-white shadow-sm">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-[72px] items-center justify-between">
          <div className="flex items-center gap-12">
            <Link href="/" className="flex items-center gap-2">
              <div className="relative flex h-8 w-8 items-center justify-center">
                <div className="absolute left-0 top-0 h-4 w-8 bg-[#0033FF]"></div>
                <div className="absolute left-0 top-4 h-4 w-4 bg-[#0011FF]"></div>
              </div>
              <span className="text-[28px] font-bold tracking-tight text-[#0B0F33] ml-1">Foodbevmart</span>
            </Link>

            <nav className="hidden lg:flex items-center gap-8 h-full">
              <Link href="/products" className="flex items-center gap-1 text-[15px] font-medium text-[#4B5563] transition-colors hover:text-[#0066FF] h-full">
                Products
              </Link>
              
              {/* Dropdown Container */}
              <div className="relative group h-full flex items-center">
                <Link href="/categories" className="flex items-center gap-1 text-[15px] font-medium text-[#4B5563] transition-colors group-hover:text-[#0066FF]">
                  Top Categories
                  <ChevronDown className="h-4 w-4 opacity-70 transition-transform group-hover:rotate-180" />
                </Link>

                {/* Dropdown Menu */}
                <div className="absolute top-[72px] left-0 w-64 bg-white border border-gray-100 rounded-b-xl shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform translate-y-2 group-hover:translate-y-0 z-50">
                  <div className="p-3">
                    {topCategories.map((cat) => (
                      <Link 
                        key={cat.name} 
                        href={cat.href}
                        className="block px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-[#E3F0FF] hover:text-[#0166FF] rounded-lg transition-colors"
                      >
                        {cat.name}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>

              <Link href="/buyers" className="flex items-center gap-1 text-[15px] font-medium text-[#4B5563] transition-colors hover:text-[#0066FF] h-full">
                For Buyers
              </Link>
              <Link href="/suppliers" className="flex items-center gap-1 text-[15px] font-medium text-[#4B5563] transition-colors hover:text-[#0066FF] h-full">
                For Suppliers
              </Link>
              <Link href="/pricing" className="flex items-center gap-1 text-[15px] font-medium text-[#4B5563] transition-colors hover:text-[#0066FF] h-full">
                Pricing
              </Link>
            </nav>
          </div>

          <div className="hidden lg:flex items-center gap-5">
            <div className="flex items-center gap-5 border-l border-border pl-5">
              {user ? (
                <>
                  <span className="text-[15px] font-semibold text-[#0B0F33] flex items-center gap-1.5">
                    Hi, {user.fullName}
                    {user.role === "admin" && (
                      <span className="px-2 py-0.5 text-xs font-bold bg-[#E3F0FF] text-[#0166FF] rounded-full">
                        Admin
                      </span>
                    )}
                    {user.role !== "admin" && user.package && user.package !== "none" && (
                      <span className={`px-2 py-0.5 text-xs font-bold rounded-full capitalize ${
                        user.packageStatus === "seized"
                          ? "bg-red-100 text-red-700 line-through"
                          : "bg-green-100 text-green-700"
                      }`}>
                        {user.package} {user.packageStatus === "seized" ? "(Seized)" : ""}
                      </span>
                    )}
                  </span>
                  {user.role === "admin" && (
                    <Link
                      href="/admin/dashboard"
                      className="text-[15px] font-medium text-[#0066FF] hover:underline"
                    >
                      Dashboard
                    </Link>
                  )}
                  <button
                    onClick={logout}
                    className="text-[15px] font-medium text-red-600 hover:underline cursor-pointer border-0 bg-transparent p-0 font-sans"
                  >
                    Log out
                  </button>
                </>
              ) : (
                <>
                  <Link
                    href="/login"
                    className="text-[15px] font-medium text-[#0066FF] hover:underline"
                  >
                    Log in
                  </Link>
                  <Link
                    href="/register"
                    className="text-[15px] font-medium text-[#0066FF] hover:underline"
                  >
                    Sign up
                  </Link>
                </>
              )}
              <Link
                href="/quote"
                className="inline-flex h-10 items-center justify-center rounded-full bg-[#0066FF] px-6 text-[15px] font-semibold text-white shadow-sm transition-colors hover:bg-[#0052cc]"
              >
                Request a Quote
              </Link>
            </div>
          </div>

          <div className="flex items-center gap-4 lg:hidden">
            <button
              type="button"
              className="text-[#0B0F33] p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <span className="sr-only">Open main menu</span>
              {mobileMenuOpen ? (
                <X className="h-6 w-6" aria-hidden="true" />
              ) : (
                <Menu className="h-6 w-6" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden border-t border-border bg-white overflow-hidden"
          >
            <div className="space-y-1 px-4 pb-6 pt-2">
              <Link
                href="/products"
                className="block rounded-md px-3 py-3 text-base font-medium text-[#4B5563] hover:bg-gray-50 hover:text-[#0066FF]"
                onClick={() => setMobileMenuOpen(false)}
              >
                Products
              </Link>

              {/* Mobile Dropdown Accordion */}
              <div>
                <button 
                  onClick={() => setMobileCategoryOpen(!mobileCategoryOpen)}
                  className="flex w-full items-center justify-between rounded-md px-3 py-3 text-base font-medium text-[#4B5563] hover:bg-gray-50 hover:text-[#0066FF]"
                >
                  Top Categories
                  <ChevronDown className={`h-5 w-5 transition-transform ${mobileCategoryOpen ? "rotate-180 text-[#0066FF]" : ""}`} />
                </button>
                <AnimatePresence>
                  {mobileCategoryOpen && (
                    <motion.div 
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden bg-gray-50/50 rounded-lg mx-2"
                    >
                      <div className="py-2 pl-4 pr-2 space-y-1 border-l-2 border-[#0066FF] ml-3 my-2">
                        {topCategories.map(cat => (
                          <Link
                            key={cat.name}
                            href={cat.href}
                            className="block px-3 py-2 text-sm font-medium text-gray-600 hover:text-[#0066FF]"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            {cat.name}
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <Link
                href="/buyers"
                className="block rounded-md px-3 py-3 text-base font-medium text-[#4B5563] hover:bg-gray-50 hover:text-[#0066FF]"
                onClick={() => setMobileMenuOpen(false)}
              >
                For Buyers
              </Link>
              <Link
                href="/suppliers"
                className="block rounded-md px-3 py-3 text-base font-medium text-[#4B5563] hover:bg-gray-50 hover:text-[#0066FF]"
                onClick={() => setMobileMenuOpen(false)}
              >
                For Suppliers
              </Link>
              <Link
                href="/pricing"
                className="block rounded-md px-3 py-3 text-base font-medium text-[#4B5563] hover:bg-gray-50 hover:text-[#0066FF]"
                onClick={() => setMobileMenuOpen(false)}
              >
                Pricing
              </Link>

              <div className="mt-6 flex flex-col gap-3 px-3 pt-4 border-t border-gray-100">
                {user ? (
                  <>
                    <span className="text-center font-bold text-[#0B0F33] py-2">
                      Hi, {user.fullName}
                      {user.role === "admin" && " (Admin)"}
                      {user.role !== "admin" && user.package && user.package !== "none" && ` (${user.package}${user.packageStatus === "seized" ? " Seized" : ""})`}
                    </span>
                    {user.role === "admin" && (
                      <Link
                        href="/admin/dashboard"
                        className="flex w-full items-center justify-center rounded-xl border border-[#0066FF] px-4 py-3 text-base font-bold text-[#0066FF] hover:bg-gray-50"
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        Dashboard
                      </Link>
                    )}
                    <button
                      onClick={() => {
                        logout();
                        setMobileMenuOpen(false);
                      }}
                      className="flex w-full items-center justify-center rounded-xl border border-red-500 px-4 py-3 text-base font-bold text-red-500 hover:bg-red-50"
                    >
                      Log out
                    </button>
                  </>
                ) : (
                  <>
                    <Link
                      href="/login"
                      className="flex w-full items-center justify-center rounded-xl border border-[#0066FF] px-4 py-3 text-base font-bold text-[#0066FF] hover:bg-gray-50"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      Log in
                    </Link>
                    <Link
                      href="/register"
                      className="flex w-full items-center justify-center rounded-xl border border-[#0066FF] px-4 py-3 text-base font-bold text-[#0066FF] hover:bg-gray-50"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      Sign up
                    </Link>
                  </>
                )}
                <Link
                  href="/quote"
                  className="flex w-full items-center justify-center rounded-xl bg-[#0066FF] px-4 py-3 text-base font-bold text-white hover:bg-[#0052cc] shadow-md"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Request a Quote
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}