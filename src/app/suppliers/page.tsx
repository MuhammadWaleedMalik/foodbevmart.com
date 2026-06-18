"use client";

import { useState } from "react";

export default function ForSuppliersPage() {
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedRanking, setSelectedRanking] = useState("");

  return (
    <main className="flex-grow">
      <main className="flex flex-col gap-12 items-center font-sans text-[#02082E] bg-[#fefffe]">
        {/* Hero Section */}
        <section className="w-full flex flex-col justify-between items-center gap-20 mb-12">
          <div
            className="w-full relative bg-cover bg-top bg-no-repeat px-8 text-center h-64 flex flex-col items-center justify-center gap-5 py-[10rem]"
            style={{ backgroundImage: "url('https://usetorg.com/images/home-page/new/homepage-bg.svg')" }}
          >
            <h1 className="font-bold px-4 text-center relative z-10 text-lg sm:text-3xl lg:text-4xl text-[#ececec]">
              Connect with Global Buyers Online and Grow Your B2B Sales
            </h1>
            <p className="text-[#acadaf] text-sm sm:text-lg max-w-7xl">
              Reach thousands of verified importers and global buyers online through our buyer directory.
              Instantly access real-time buyer requests, explore a buyer list, and respond to buyer requests
              without intermediaries. Start connecting with serious buyers today. Join for free and grow your
              B2B sales.
            </p>
          </div>

          {/* Request Marketplace Section */}
          <div className="container grid lg:grid-cols-2 gap-2 items-center py-12">
            <div className="space-y-6 px-4">
              <div className="flex items-center space-x-2">
                <img
                  alt="Money icon"
                  loading="lazy"
                  width="32"
                  height="32"
                  className="h-8 w-8"
                  src="https://usetorg.com/images/home-page/new/homepage-bg.svg"
                />
                <h2 className="text-3xl lg:text-4xl font-bold text-[#02082E]">Request Marketplace</h2>
              </div>
              <p className="text-lg text-gray-600">
                Browse 1,000+ real-time global buying requests and respond instantly. Connect directly with
                global buyers online who are actively sourcing your products—no intermediaries. This is your
                gateway to high-quality B2B trade leads.
              </p>
              <ul className="space-y-3 text-gray-600 list-disc list-inside marker:text-[#2267F6]">
                <li>New sourcing and trade leads added daily</li>
                <li>All buyers are manually verified</li>
                <li>Trusted by industry leaders.</li>
                <li>Submit quotes and negotiate directly with buyers</li>
              </ul>
              <a
                href="https://app.usetorg.com/sign-up?type=Seller&mode=Access%20-%20Signup&utm_source=torg&utm_medium=landing-page&utm_campaign=for-uppliers-marketplace"
                className="btn font-bold btn-blue rounded-full w-[240px] justify-center inline-block text-center bg-[#2267F6] text-white py-2 px-4"
              >
                View Live Requests
              </a>
            </div>
            <div className="order-first lg:order-last px-0 relative transform-gpu transition-transform duration-300 md:hover:scale-105 will-change-transform">
              <div className="border-2 border-[#A7C4FF] rounded-lg p-6 hover:border-[#2267F6] transition-all duration-300 bg-white shadow-lg w-full overflow-hidden">
                <div className="space-y-4">
                  {/* Request Card 1 */}
                  <div className="border border-[#A7C4FF] rounded-lg p-4 bg-[#F9FBFE] hover:bg-blue-50 transition-colors overflow-hidden break-words">
                    <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                      <div className="sm:w-16 w-12 flex justify-center flex-shrink-0">
                        <div className="w-12 h-12 bg-[#2267F6] rounded-lg flex items-center justify-center border-2 border-[#A7C4FF] overflow-hidden">
                          <span className="text-white font-bold text-lg blur-[4px] select-none">C</span>
                        </div>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="font-semibold text-sm mb-1 blur-[4px] select-none">Confidential Buyer</div>
                        <div className="flex items-center text-xs text-gray-600">
                          <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" className="h-3 w-3 mr-1">
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="2"
                              d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                            />
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="2"
                              d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                            />
                          </svg>
                          United States
                        </div>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-semibold text-gray-900 mb-1">Protein Bars</div>
                        <div className="text-xs text-gray-500 mb-1">Type: <span className="text-gray-900">RFI</span></div>
                        <div className="text-xs text-gray-500">Quantity: <span className="text-gray-900">100,000 units</span></div>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-xs text-gray-500 mb-1">Description:</div>
                        <div className="text-xs text-gray-900 mb-1">
                          Low sugar, high fiber, gluten-free protein bars for private label
                        </div>
                      </div>
                    </div>
                  </div>
                  {/* Request Card 2 */}
                  <div className="border border-[#A7C4FF] rounded-lg p-4 bg-[#F9FBFE] hover:bg-blue-50 transition-colors overflow-hidden break-words">
                    <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                      <div className="sm:w-16 w-12 flex justify-center flex-shrink-0">
                        <div className="w-12 h-12 bg-[#2267F6] rounded-lg flex items-center justify-center border-2 border-[#A7C4FF] overflow-hidden">
                          <span className="text-white font-bold text-lg blur-[4px] select-none">A</span>
                        </div>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="font-semibold text-sm mb-1 blur-[4px] select-none">Anonymous Importer</div>
                        <div className="flex items-center text-xs text-gray-600">
                          <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" className="h-3 w-3 mr-1">
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="2"
                              d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                            />
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="2"
                              d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                            />
                          </svg>
                          Norway
                        </div>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-semibold text-gray-900 mb-1">Premium Olive Oil</div>
                        <div className="text-xs text-gray-500 mb-1">Type: <span className="text-gray-900">RFQ</span></div>
                        <div className="text-xs text-gray-500">Quantity: <span className="text-gray-900">50,000 units</span></div>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-xs text-gray-500 mb-1">Description:</div>
                        <div className="text-xs text-gray-900 mb-1">
                          Premium grade extra virgin olive oil with 1l and 0.5l packaging
                        </div>
                      </div>
                    </div>
                  </div>
                  {/* Request Card 3 */}
                  <div className="border border-[#A7C4FF] rounded-lg p-4 bg-[#F9FBFE] hover:bg-blue-50 transition-colors overflow-hidden break-words">
                    <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                      <div className="sm:w-16 w-12 flex justify-center flex-shrink-0">
                        <div className="w-12 h-12 bg-[#2267F6] rounded-lg flex items-center justify-center border-2 border-[#A7C4FF] overflow-hidden">
                          <span className="text-white font-bold text-lg blur-[4px] select-none">P</span>
                        </div>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="font-semibold text-sm mb-1 blur-[4px] select-none">Private Distributor, Ltd.</div>
                        <div className="flex items-center text-xs text-gray-600">
                          <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" className="h-3 w-3 mr-1">
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="2"
                              d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                            />
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="2"
                              d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                            />
                          </svg>
                          Germany
                        </div>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-semibold text-gray-900 mb-1">Kids Cereal</div>
                        <div className="text-xs text-gray-500 mb-1">Type: <span className="text-gray-900">RFI</span></div>
                        <div className="text-xs text-gray-500">Quantity: <span className="text-gray-900">20,000 per SKU</span></div>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-xs text-gray-500 mb-1">Description:</div>
                        <div className="text-xs text-gray-900 mb-1">
                          A range of extruded kids breakfast cereals for private label with...
                        </div>
                      </div>
                    </div>
                  </div>
                  {/* Request Card 4 */}
                  <div className="border border-[#A7C4FF] rounded-lg p-4 bg-[#F9FBFE] hover:bg-blue-50 transition-colors overflow-hidden break-words">
                    <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                      <div className="sm:w-16 w-12 flex justify-center flex-shrink-0">
                        <div className="w-12 h-12 bg-[#2267F6] rounded-lg flex items-center justify-center border-2 border-[#A7C4FF] overflow-hidden">
                          <span className="text-white font-bold text-lg blur-[4px] select-none">U</span>
                        </div>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="font-semibold text-sm mb-1 blur-[4px] select-none">Undisclosed Holdings</div>
                        <div className="flex items-center text-xs text-gray-600">
                          <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" className="h-3 w-3 mr-1">
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="2"
                              d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                            />
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="2"
                              d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                            />
                          </svg>
                          Netherlands
                        </div>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-semibold text-gray-900 mb-1">Frozen Fruits and Vegetables</div>
                        <div className="text-xs text-gray-500 mb-1">Type: <span className="text-gray-900">RFQ</span></div>
                        <div className="text-xs text-gray-500">Quantity: <span className="text-gray-900">10 tons per SKU</span></div>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-xs text-gray-500 mb-1">Description:</div>
                        <div className="text-xs text-gray-900 mb-1">Monthly supplier of each SKU in Bulk</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Boost Your Ranking Section */}
          <div className="w-full bg-gray-50 py-12">
            <div className="container mx-auto">
              <div className="grid lg:grid-cols-2 gap-12 items-start min-w-0">
                {/* Ranking Card */}
                <div className="px-4 w-full min-w-0">
                  <div className="border-2 border-[#A7C4FF] rounded-lg p-6 hover:border-[#2267F6] transition-all duration-300 md:hover:scale-105 bg-white shadow-lg transform-gpu will-change-transform min-w-0 overflow-hidden max-w-full">
                    <div className="space-y-4">
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4 gap-2 min-w-0">
                        <div className="font-bold text-base sm:text-lg text-[#02082E] break-words min-w-0">
                          Current Category: <span className="text-[#2267F6]">Olive</span>
                        </div>
                        <div className="font-bold text-base sm:text-lg text-[#2267F6] break-words min-w-0">
                          Your rank: 17
                        </div>
                      </div>
                      <div className="space-y-4">
                        {/* Ranking Item 1 */}
                        <div className="border border-[#A7C4FF] rounded-lg p-3 bg-[#F9FBFE] hover:bg-blue-50 transition-colors h-[7rem]">
                          <div className="h-full flex items-center gap-4">
                            <div className="h-full">
                              <div className="h-full w-[7rem] rounded overflow-hidden border border-[#A7C4FF] flex items-center justify-center bg-black">
                                <img
                                  src="/boost-your-ranking/romano.png"
                                  alt="Romano Vincenzo & C Sas logo"
                                  className="object-contain w-15 h-15"
                                />
                              </div>
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center justify-between mb-1 min-w-0">
                                <h4 className="font-semibold text-xs sm:text-sm text-[#02082E] truncate min-w-0">
                                  Romano Vincenzo & C Sas
                                </h4>
                                <div className="w-5 h-5 bg-gradient-to-br from-blue-400 to-blue-200 rounded flex items-center justify-center ml-2">
                                  <span className="text-xs font-bold text-blue-900">#1</span>
                                </div>
                              </div>
                              <p className="text-[11px] sm:text-xs text-gray-600 mb-1 leading-tight break-words">
                                Romano Vincenzo produces authentic Sicilian olive oils, bringing the essence of ...
                              </p>
                              <div className="flex items-center justify-between text-[11px] sm:text-xs text-gray-600 min-w-0">
                                <span className="flex items-center min-w-0">
                                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" className="h-3 w-3 mr-1">
                                    <path
                                      strokeLinecap="round"
                                      strokeLinejoin="round"
                                      strokeWidth="2"
                                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                                    />
                                    <path
                                      strokeLinecap="round"
                                      strokeLinejoin="round"
                                      strokeWidth="2"
                                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                                    />
                                  </svg>
                                  <span className="truncate max-w-[8rem] sm:max-w-none">Italy</span>
                                </span>
                                <div className="flex items-center justify-end">
                                  <span className="text-[11px] sm:text-xs border border-gray-300 px-2 py-1 rounded bg-gray-50">
                                    Private Label
                                  </span>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        {/* Ranking Item 2 */}
                        <div className="border border-[#A7C4FF] rounded-lg p-3 bg-[#F9FBFE] hover:bg-blue-50 transition-colors h-[7rem]">
                          <div className="h-full flex items-center gap-4">
                            <div className="h-full">
                              <div className="h-full w-[7rem] rounded overflow-hidden border border-[#A7C4FF] flex items-center justify-center bg-white">
                                <img
                                  src="/boost-your-ranking/azienda.png"
                                  alt="Azienda Agricola La Sala logo"
                                  className="object-contain w-15 h-15"
                                />
                              </div>
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center justify-between mb-1 min-w-0">
                                <h4 className="font-semibold text-xs sm:text-sm text-[#02082E] truncate min-w-0">
                                  Azienda Agricola La Sala
                                </h4>
                                <div className="w-5 h-5 bg-gradient-to-br from-blue-400 to-blue-200 rounded flex items-center justify-center ml-2">
                                  <span className="text-xs font-bold text-blue-900">#2</span>
                                </div>
                              </div>
                              <p className="text-[11px] sm:text-xs text-gray-600 mb-1 leading-tight break-words">
                                Azienda Agricola La Sala is a family-run agricultural company with over 80 years...
                              </p>
                              <div className="flex items-center justify-between text-[11px] sm:text-xs text-gray-600 min-w-0">
                                <span className="flex items-center min-w-0">
                                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" className="h-3 w-3 mr-1">
                                    <path
                                      strokeLinecap="round"
                                      strokeLinejoin="round"
                                      strokeWidth="2"
                                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                                    />
                                    <path
                                      strokeLinecap="round"
                                      strokeLinejoin="round"
                                      strokeWidth="2"
                                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                                    />
                                  </svg>
                                  <span className="truncate max-w-[8rem] sm:max-w-none">Italy</span>
                                </span>
                                <div className="flex items-center justify-end">
                                  <span className="text-[11px] sm:text-xs border border-gray-300 px-2 py-1 rounded bg-gray-50">
                                    Private Label
                                  </span>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        {/* Ranking Item 3 */}
                        <div className="border border-[#A7C4FF] rounded-lg p-3 bg-[#F9FBFE] hover:bg-blue-50 transition-colors h-[7rem]">
                          <div className="h-full flex items-center gap-4">
                            <div className="h-full">
                              <div className="h-full w-[7rem] rounded overflow-hidden border border-[#A7C4FF] flex items-center justify-center bg-black">
                                <img
                                  src="/boost-your-ranking/tinto.png"
                                  alt="Tinto Y Oro logo"
                                  className="object-contain w-15 h-15"
                                />
                              </div>
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center justify-between mb-1 min-w-0">
                                <h4 className="font-semibold text-xs sm:text-sm text-[#02082E] truncate min-w-0">
                                  Tinto Y Oro
                                </h4>
                                <div className="w-5 h-5 bg-gradient-to-br from-blue-400 to-blue-200 rounded flex items-center justify-center ml-2">
                                  <span className="text-xs font-bold text-blue-900">#3</span>
                                </div>
                              </div>
                              <p className="text-[11px] sm:text-xs text-gray-600 mb-1 leading-tight break-words">
                                Tinto y Oro is a source and supplier of gourmet products from Southern Europe, s...
                              </p>
                              <div className="flex items-center justify-between text-[11px] sm:text-xs text-gray-600 min-w-0">
                                <span className="flex items-center min-w-0">
                                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" className="h-3 w-3 mr-1">
                                    <path
                                      strokeLinecap="round"
                                      strokeLinejoin="round"
                                      strokeWidth="2"
                                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                                    />
                                    <path
                                      strokeLinecap="round"
                                      strokeLinejoin="round"
                                      strokeWidth="2"
                                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                                    />
                                  </svg>
                                  <span className="truncate max-w-[8rem] sm:max-w-none">Spain</span>
                                </span>
                                <div className="flex items-center justify-end">
                                  <span className="text-[11px] sm:text-xs border border-gray-300 px-2 py-1 rounded bg-gray-50">
                                    Private Label
                                  </span>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="flex gap-4 mt-6 w-full">
                        <div className="flex-1 bg-white rounded-lg p-4 border border-[#A7C4FF] flex flex-col items-center w-full min-w-0">
                          <div className="text-xs text-gray-600 mb-1">Monthly Views</div>
                          <div className="font-bold text-[#2267F6] text-lg">+346%</div>
                        </div>
                        <div className="flex-1 bg-white rounded-lg p-4 border border-[#A7C4FF] flex flex-col items-center w-full min-w-0">
                          <div className="text-xs text-gray-600 mb-1">Buyer Inquiries</div>
                          <div className="font-bold text-[#2267F6] text-lg">+128%</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Boost Form */}
                <div className="px-4 sm:pl-8 w-full flex flex-col items-start justify-center min-h-full min-w-0">
                  <div className="w-full max-w-sm mb-6">
                    <div className="flex items-center space-x-2 mb-3">
                      <img
                        alt="Manage/ranking icon"
                        loading="lazy"
                        width="32"
                        height="32"
                        className="h-8 w-8"
                        src="/icons/manage.svg"
                      />
                      <h2 className="text-3xl lg:text-4xl font-bold text-[#02082E]">Boost Your Ranking</h2>
                    </div>
                    <p className="text-lg text-gray-600 leading-relaxed mb-4">
                      Reach 100,000+ monthly buyer searches. Increase your exposure in importers directories
                      and stand out in a competitive marketplace:
                    </p>
                    <ul className="space-y-3 text-gray-600 list-disc list-inside marker:text-[#2267F6]">
                      <li>Move to the top of search results and increase your profile views</li>
                      <li>Increase visibility within your niche and attract targeted trade leads</li>
                    </ul>
                  </div>
                  <form className="bg-white border border-[#A7C4FF] rounded-lg p-6 shadow-lg w-full max-w-sm flex flex-col gap-4">
                    <label className="font-bold text-sm text-[#02082E]">Category</label>
                    <input
                      placeholder="Enter your category"
                      className="border border-[#A7C4FF] rounded px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-[#2267F6]"
                      type="text"
                      value={selectedCategory}
                      onChange={(e) => setSelectedCategory(e.target.value)}
                    />
                    <label className="font-bold text-sm text-[#02082E]">Your Ranking</label>
                    <select
                      className="border border-[#A7C4FF] rounded px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-[#2267F6]"
                      value={selectedRanking}
                      onChange={(e) => setSelectedRanking(e.target.value)}
                    >
                      <option value="">Select ranking</option>
                      <option value="1">1</option>
                      <option value="2">2</option>
                      <option value="3">3</option>
                      <option value="4">4</option>
                      <option value="5">5</option>
                    </select>
                    <a
                      href="https://app.usetorg.com/sign-up?type=Seller&mode=Access%20-%20Signup&utm_source=torg&utm_medium=landing-page&utm_campaign=for-suppliers-uprank"
                      className="btn font-bold btn-blue rounded-full w-full justify-center mt-4 inline-block text-center bg-[#2267F6] text-white py-2 px-4"
                    >
                      Boost my ranking
                    </a>
                  </form>
                </div>
              </div>
            </div>
          </div>

          {/* Buyer Database Section */}
          <div className="container grid lg:grid-cols-2 gap-2 items-center py-12">
            <div className="space-y-6 px-4">
              <div className="flex items-center space-x-2">
                <img
                  alt="Database icon"
                  loading="lazy"
                  width="32"
                  height="32"
                  className="h-8 w-8"
                  src="/icons/database.svg"
                />
                <h2 className="text-3xl lg:text-4xl font-bold text-[#02082E]">Buyer Database</h2>
              </div>
              <p className="text-lg text-gray-600">
                Instant access to a database of over 60,000 international buyers. Filter buyers by product
                category, company type, and location
              </p>
              <ul className="space-y-3 text-gray-600 list-disc list-inside marker:text-[#2267F6]">
                <li>Get contact details of key decision-makers such as category managers</li>
                <li>See contact job history and why they're relevant</li>
                <li>Get matched with the right global buyers online by our AI assistant</li>
              </ul>
              <a
                href="https://app.usetorg.com/sign-up?type=Seller&mode=Access%20-%20Signup&utm_source=torg&utm_medium=landing-page&utm_campaign=for-suppliers-buyerdb"
                className="btn font-bold btn-blue rounded-full w-[240px] justify-center inline-block text-center bg-[#2267F6] text-white py-2 px-4"
              >
                Search Database
              </a>
            </div>
            <div className="order-first lg:order-last px-0 relative transform-gpu transition-transform duration-300 group hover:scale-105 will-change-transform">
              <div className="border-2 border-[#A7C4FF] rounded-lg p-6 hover:border-[#2267F6] transition-all duration-300 bg-white shadow-lg pt-12 relative transform-gpu">
                {/* AI Matched Header */}
                <div className="absolute left-1/2 -translate-x-1/2 -top-8 z-10 pointer-events-none transform-gpu transition-transform duration-300 will-change-transform">
                  <div className="flex items-center gap-3 bg-white border-[#02082E] border-[2px] rounded-[50px] w-[13rem] md:w-[15rem] h-[4.2rem] md:h-[4.125rem] lg:h-[4.125rem] lg:w-[14rem]">
                    <div className="relative left-[0.2rem] md:left-[0.2rem] md:w-[60px] md:h-[60px] lg:w-[55px] lg:h-[55px] w-[60px] h-[60px]">
                      <img
                        alt="matched by alex"
                        loading="lazy"
                        className="absolute inset-0 w-full h-full object-cover object-center"
                        src="/icons/Alex.png"
                      />
                    </div>
                    <div className="flex flex-col items-center">
                      <div className="flex items-left flex-col gap-0 justify-center">
                        <span className="text-[#02082E] md:text-[1.2rem] lg:text-[1.2rem] font-bold leading-[1.2]">
                          Matched by
                        </span>
                        <div className="text-[#2267F6] md:text-[1.2rem] lg:text-[1.2rem] font-bold flex items-center gap-2">
                          <p className="leading-[1.2]">Alex</p>
                          <div className="text-[#02082E] text-[1.87rem] font-bol relative w-[20px] h-[20px]">
                            <img
                              src="/icons/AI_Icon.svg"
                              alt="AI"
                              className="w-[20px] h-[20px]"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                {/* Search Bar */}
                <div className="mb-6">
                  <div className="flex items-center border-2 border-[#2267F6] rounded-[30px] p-3 shadow">
                    <input
                      readOnly
                      className="flex-1 border-none outline-none text-[#2267F6] text-lg font-bold"
                      type="text"
                      value="Distributors of organic products in Germany"
                    />
                    <div className="bg-blue-600 text-white p-2 rounded-full w-8 h-8 flex items-center justify-center">
                      <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" className="w-4 h-4">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M21 21l-4.35-4.35"
                        />
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M11 11a4 4 0 11-8 0 4 4 0 018 0z"
                        />
                      </svg>
                    </div>
                  </div>
                </div>
                {/* Action Buttons */}
                <div className="mb-6">
                  <div className="flex gap-3 flex-wrap">
                    <button className="px-4 py-2 rounded-lg text-sm font-medium transition-colors bg-blue-600 text-white">
                      Distributors of organic products in Germany
                    </button>
                    <button className="px-4 py-2 rounded-lg text-sm font-medium bg-white border-2 border-green-300 text-green-600 hover:bg-green-50 animate-bounce-3s">
                      Reveal Contact
                    </button>
                  </div>
                </div>
                <div className="text-[#2267F6] text-lg font-bold mb-4">148 results found</div>
                <div className="space-y-4">
                  {/* Buyer Card */}
                  <div className="border border-[#A7C4FF] rounded-lg p-4 bg-white">
                    <div className="flex gap-4">
                      <div className="w-16 h-16 border border-[#A7C4FF] rounded-[15px] overflow-hidden bg-gray-100 flex items-center justify-center">
                        <img src="/boost-your-ranking/terra.png" alt="Buyer logo" className="w-full h-full object-contain" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-lg font-bold text-gray-900 mb-1">TERRA NATURKOST HANDELS KG</h3>
                        <div className="flex items-center text-sm text-gray-500 gap-2 mb-2">
                          <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" className="w-4 h-4">
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="2"
                              d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                            />
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="2"
                              d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                            />
                          </svg>
                          Germany
                        </div>
                        <p className="text-sm text-gray-600">
                          Terra Naturkost Handels KG is a leading organic wholesaler based in Berlin, providing a
                          comprehensive range of high-quality organic food products. Their diverse product range
                          includes fresh fruits and vegetables, dairy products, meats, fine wines, pasta, spices,
                          and cosmetics.
                        </p>
                      </div>
                    </div>
                    <div className="mt-3 border border-[#A7C4FF] rounded-[15px] p-3 bg-[#F9FBFE]">
                      <div className="flex items-center gap-2 font-bold text-[#2267F6] mb-2">
                        <div className="w-5 h-5 rounded-full flex items-center justify-center">
                          <img src="/icons/AI_Icon.svg" alt="AI" className="w-5 h-5" />
                        </div>
                        Highly Relevant
                      </div>
                      <div className="text-xs text-[#6D87AA] mb-2">1/148</div>
                      <div>
                        <p className="text-[#02082E] text-sm font-semibold">Why this suppliers was chosen:</p>
                        <p className="text-gray-600 text-sm">
                          Terra Naturkost Handels KG is a leading organic wholesaler in Berlin, Germany. Its
                          focus on a comprehensive range of high-quality organic food from local and regional
                          suppliers makes it highly relevant.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Find Buyers by category */}
          <section className="w-full bg-white flex flex-col justify-center items-center py-6 md:py-10 gap-8 px-4 md:px-2">
            <div className="container max-w-6xl">
              <h2 className="text-3xl mb-8 font-bold text-center text-[#02082E]">Find Buyers by category</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                <div className="flex flex-col gap-2">
                  <a className="text-blue-600 hover:text-blue-800 hover:underline text-sm font-medium" href="/buyers/cottonseed-oil">Aceite de semilla de algodón Buyers</a>
                  <a className="text-blue-600 hover:text-blue-800 hover:underline text-sm font-medium" href="/buyers/dry-food">Alimento Seco Buyers</a>
                  <a className="text-blue-600 hover:text-blue-800 hover:underline text-sm font-medium" href="/buyers/american-spices">American Spices Buyers</a>
                  <a className="text-blue-600 hover:text-blue-800 hover:underline text-sm font-medium" href="/buyers/herring">Aringa Buyers</a>
                  <a className="text-blue-600 hover:text-blue-800 hover:underline text-sm font-medium" href="/buyers/avocado">Avocado Buyers</a>
                  <a className="text-blue-600 hover:text-blue-800 hover:underline text-sm font-medium" href="/buyers/avocado-oil">Avocado Oil Buyers</a>
                  <a className="text-blue-600 hover:text-blue-800 hover:underline text-sm font-medium" href="/buyers/bakery-product">Bäckereiprodukt Buyers</a>
                </div>
                <div className="flex flex-col gap-2">
                  <a className="text-blue-600 hover:text-blue-800 hover:underline text-sm font-medium" href="/buyers/caramel">Caramel Buyers</a>
                  <a className="text-blue-600 hover:text-blue-800 hover:underline text-sm font-medium" href="/buyers/restaurant-food">Cibo del ristorante Buyers</a>
                  <a className="text-blue-600 hover:text-blue-800 hover:underline text-sm font-medium" href="/buyers/dog-food">Cibo per cani Buyers</a>
                  <a className="text-blue-600 hover:text-blue-800 hover:underline text-sm font-medium" href="/buyers/cooking-oil">Cooking Oil Buyers</a>
                  <a className="text-blue-600 hover:text-blue-800 hover:underline text-sm font-medium" href="/buyers/sweets">Dulces Buyers</a>
                  <a className="text-blue-600 hover:text-blue-800 hover:underline text-sm font-medium" href="/buyers/fruits-and-vegetables">Fruits et Légumes Buyers</a>
                  <a className="text-blue-600 hover:text-blue-800 hover:underline text-sm font-medium" href="/buyers/garlic">Garlic Buyers</a>
                </div>
                <div className="flex flex-col gap-2">
                  <a className="text-blue-600 hover:text-blue-800 hover:underline text-sm font-medium" href="/buyers/halal-food">Halal Food Buyers</a>
                  <a className="text-blue-600 hover:text-blue-800 hover:underline text-sm font-medium" href="/buyers/italian-coffee">Italian Coffee Buyers</a>
                  <a className="text-blue-600 hover:text-blue-800 hover:underline text-sm font-medium" href="/buyers/lettuce">Kopfsalat Buyers</a>
                  <a className="text-blue-600 hover:text-blue-800 hover:underline text-sm font-medium" href="/buyers/prawn">Langostino Buyers</a>
                  <a className="text-blue-600 hover:text-blue-800 hover:underline text-sm font-medium" href="/buyers/mango">Mango Buyers</a>
                  <a className="text-blue-600 hover:text-blue-800 hover:underline text-sm font-medium" href="/buyers/orange">Naranja Buyers</a>
                  <a className="text-blue-600 hover:text-blue-800 hover:underline text-sm font-medium" href="/buyers/nougat">Nougat Buyers</a>
                </div>
                <div className="flex flex-col gap-2">
                  <a className="text-blue-600 hover:text-blue-800 hover:underline text-sm font-medium" href="/buyers/chicken">Pollo Buyers</a>
                  <a className="text-blue-600 hover:text-blue-800 hover:underline text-sm font-medium" href="/buyers/rice">Riso Buyers</a>
                  <a className="text-blue-600 hover:text-blue-800 hover:underline text-sm font-medium" href="/buyers/parboiled-rice">Riz étuvé Buyers</a>
                  <a className="text-blue-600 hover:text-blue-800 hover:underline text-sm font-medium" href="/buyers/cream">Sahne Buyers</a>
                  <a className="text-blue-600 hover:text-blue-800 hover:underline text-sm font-medium" href="/buyers/sardines">Sardinas Buyers</a>
                  <a className="text-blue-600 hover:text-blue-800 hover:underline text-sm font-medium" href="/buyers/tequila">Tequila Buyers</a>
                  <a className="text-blue-600 hover:text-blue-800 hover:underline text-sm font-medium" href="/buyers/wholesale">Vente en gros Buyers</a>
                </div>
              </div>
            </div>
          </section>

          {/* Find buyers by country */}
          <section className="w-full flex flex-col justify-center items-center py-6 md:py-10 gap-8 px-4 md:px-0">
            <div className="container max-w-6xl">
              <h2 className="text-3xl mb-8 font-bold text-center text-[#02082E]">Find buyers by country</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                <div className="flex flex-col gap-2">
                  <a className="text-blue-600 hover:text-blue-800 hover:underline text-sm font-medium" href="/buyers/algeria">Buyers in Algeria</a>
                  <a className="text-blue-600 hover:text-blue-800 hover:underline text-sm font-medium" href="/buyers/ecuador">Buyers in Ecuador</a>
                  <a className="text-blue-600 hover:text-blue-800 hover:underline text-sm font-medium" href="/buyers/bolivia-plurinational-state-of-bolivia">Buyers in Bolivia</a>
                  <a className="text-blue-600 hover:text-blue-800 hover:underline text-sm font-medium" href="/buyers/france">Buyers in France</a>
                  <a className="text-blue-600 hover:text-blue-800 hover:underline text-sm font-medium" href="/buyers/philippines">Buyers in Philippines</a>
                  <a className="text-blue-600 hover:text-blue-800 hover:underline text-sm font-medium" href="/buyers/albania">Buyers in Albania</a>
                  <a className="text-blue-600 hover:text-blue-800 hover:underline text-sm font-medium" href="/buyers/pakistan">Buyers in Pakistan</a>
                </div>
                <div className="flex flex-col gap-2">
                  <a className="text-blue-600 hover:text-blue-800 hover:underline text-sm font-medium" href="/buyers/macedonia">Buyers in Macedonia</a>
                  <a className="text-blue-600 hover:text-blue-800 hover:underline text-sm font-medium" href="/buyers/nigeria">Buyers in Nigeria</a>
                  <a className="text-blue-600 hover:text-blue-800 hover:underline text-sm font-medium" href="/buyers/lithuania">Buyers in Lithuania</a>
                  <a className="text-blue-600 hover:text-blue-800 hover:underline text-sm font-medium" href="/buyers/new-zealand">Buyers in New Zealand</a>
                  <a className="text-blue-600 hover:text-blue-800 hover:underline text-sm font-medium" href="/buyers/hong-kong">Buyers in Hong Kong</a>
                  <a className="text-blue-600 hover:text-blue-800 hover:underline text-sm font-medium" href="/buyers/kenya">Buyers in Kenya</a>
                  <a className="text-blue-600 hover:text-blue-800 hover:underline text-sm font-medium" href="/buyers/iceland">Buyers in Iceland</a>
                </div>
                <div className="flex flex-col gap-2">
                  <a className="text-blue-600 hover:text-blue-800 hover:underline text-sm font-medium" href="/buyers/brazil">Buyers in Brazil</a>
                  <a className="text-blue-600 hover:text-blue-800 hover:underline text-sm font-medium" href="/buyers/morocco">Buyers in Morocco</a>
                  <a className="text-blue-600 hover:text-blue-800 hover:underline text-sm font-medium" href="/buyers/korea-republic-of-south-korea">Buyers in South Korea</a>
                  <a className="text-blue-600 hover:text-blue-800 hover:underline text-sm font-medium" href="/buyers/singapore">Buyers in Singapore</a>
                  <a className="text-blue-600 hover:text-blue-800 hover:underline text-sm font-medium" href="/buyers/china">Buyers in China</a>
                  <a className="text-blue-600 hover:text-blue-800 hover:underline text-sm font-medium" href="/buyers/panama">Buyers in Panama</a>
                  <a className="text-blue-600 hover:text-blue-800 hover:underline text-sm font-medium" href="/buyers/lebanon">Buyers in Lebanon</a>
                </div>
                <div className="flex flex-col gap-2">
                  <a className="text-blue-600 hover:text-blue-800 hover:underline text-sm font-medium" href="/buyers/puerto-rico">Buyers in Puerto Rico</a>
                  <a className="text-blue-600 hover:text-blue-800 hover:underline text-sm font-medium" href="/buyers/mauritius">Buyers in Mauritius</a>
                  <a className="text-blue-600 hover:text-blue-800 hover:underline text-sm font-medium" href="/buyers/belgium">Buyers in Belgium</a>
                  <a className="text-blue-600 hover:text-blue-800 hover:underline text-sm font-medium" href="/buyers/indonesia">Buyers in Indonesia</a>
                  <a className="text-blue-600 hover:text-blue-800 hover:underline text-sm font-medium" href="/buyers/mexico">Buyers in Mexico</a>
                  <a className="text-blue-600 hover:text-blue-800 hover:underline text-sm font-medium" href="/buyers/turkey">Buyers in Turkey</a>
                  <a className="text-blue-600 hover:text-blue-800 hover:underline text-sm font-medium" href="/buyers/uruguay">Buyers in Uruguay</a>
                </div>
              </div>
            </div>
          </section>

          {/* Ready to Connect CTA */}
          <div className="w-full bg-gray-50 py-16 mt-12 rounded-lg text-center">
            <h2 className="text-3xl font-bold text-[#02082E] mb-4">Ready to Connect with More Buyers?</h2>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              Join thousands of suppliers who are already growing their business with our platform
            </p>
            <div className="flex flex-col sm:flex-row items-center gap-4 justify-center">
              <a
                href="https://app.usetorg.com/sign-up?type=Seller&mode=Access%20-%20Signup"
                className="btn font-bold btn-blue rounded-full w-[240px] justify-center inline-block text-center bg-[#2267F6] text-white py-2 px-4"
              >
                Start Free Trial
              </a>
              <a
                href="https://meetings-eu1.hubspot.com/juliana-paz"
                className="btn font-bold rounded-full w-[240px] justify-center inline-block text-center border border-[#2267F6] text-[#2267F6] bg-white py-2 px-4"
              >
                Schedule Demo
              </a>
            </div>
          </div>
        </section>

        {/* Torg for Suppliers Banner */}
        <section className="bg-[#f2f7ff] w-full flex justify-center py-10">
          <div className="container flex flex-col-reverse md:flex-row-reverse justify-between gap-14 px-5">
            <div className="flex flex-1 max-w-[560px]">
              <img
                alt="Supplier"
                className="h-auto w-auto object-contain"
                src="https://frontend-taupe-five-56.vercel.app/images/for-suppliers/supplier-img.png"
              />
            </div>
            <div className="flex flex-1 flex-col justify-center gap-6 text-[#02082E]">
              <div className="font-bold text-lg text-[#2267F6]">TORG FOR SUPPLIERS</div>
              <h2 className="font-bold text-3xl lg:text-4xl">New buyer introductions made simple</h2>
              <ul className="flex flex-col marker:text-[#2267F6] text-lg gap-4 list-disc lg:w-3/4 px-4">
                <li>
                  Connect directly with <b>verified buyers</b> and make offers and product recommendations
                </li>
                <li>
                  Get infront of <b>100,000+ supplier searches</b> by buyers.
                </li>
                <li>Showcase your products digitally and improve your online presence</li>
              </ul>
            </div>
          </div>
        </section>
      </main>
    </main>
  );
}