"use client";

import { useState, useEffect } from "react";

// Product data (20 items)
const originalProducts = [
  {
    id: 94588,
    name: "Bulgur Wheat Fine 1kg",
    price: "€1.20",
    moq: 20000,
    privateLabelMoq: 40000,
    certifications: ["IFS"],
    country: "Turkey",
    shelfLife: "24 months",
    weight: "1kg",
    incoterm: "EXW",
    image: "https://storage.googleapis.com/torg-cms-media/media/original_images/bulgur-wheat-fine-1kg-product_06UeHdO.webp",
    category: "Ingredients",
    categorySlug: "ingredients",
  },
  {
    id: 94562,
    name: "Matcha Culinary Grade Organic (Kyoto, Japan) 20kg",
    price: "€525.00",
    moq: 500,
    privateLabelMoq: 2000,
    certifications: [],
    country: "UK",
    shelfLife: "12 months",
    weight: "20kg",
    incoterm: "EXW",
    image: "https://storage.googleapis.com/torg-cms-media/media/original_images/matcha-culinary-grade-organic-kyoto-japan-20kg-product.webp",
    category: "Ingredients",
    categorySlug: "ingredients",
  },
  {
    id: 94561,
    name: "Matcha Ceremonial Grade (China) 1kg",
    price: "€100.00",
    moq: 500,
    privateLabelMoq: 2000,
    certifications: [],
    country: "UK",
    shelfLife: "12 months",
    weight: "1kg",
    incoterm: "EXW",
    image: "https://storage.googleapis.com/torg-cms-media/media/original_images/matcha-ceremonial-grade-china-1kg-product.webp",
    category: "Ingredients",
    categorySlug: "ingredients",
  },
  {
    id: 94560,
    name: "Matcha Ceremonial Grade (Yame, Japan) 1kg",
    price: "€200.00",
    moq: 500,
    privateLabelMoq: 2000,
    certifications: [],
    country: "UK",
    shelfLife: "12 months",
    weight: "1kg",
    incoterm: "EXW",
    image: "https://storage.googleapis.com/torg-cms-media/media/original_images/matcha-ceremonial-grade-yame-japan-1kg-product.webp",
    category: "Ingredients",
    categorySlug: "ingredients",
  },
  {
    id: 94550,
    name: "Chewing Gum Peppermint 30g",
    price: "€0.72",
    moq: 20000,
    privateLabelMoq: 50000,
    certifications: ["IFS"],
    country: "Poland",
    shelfLife: "24 months",
    weight: "30g",
    incoterm: "EXW",
    image: "https://storage.googleapis.com/torg-cms-media/media/original_images/chewing-gum-peppermint-30g-product.webp",
    category: "Confectionery",
    categorySlug: "confectionery",
  },
  {
    id: 94549,
    name: "Hard Candy Fruit Mix 200g",
    price: "€0.84",
    moq: 20000,
    privateLabelMoq: 40000,
    certifications: ["IFS"],
    country: "Czech Republic",
    shelfLife: "24 months",
    weight: "200g",
    incoterm: "EXW",
    image: "https://storage.googleapis.com/torg-cms-media/media/original_images/hard-candy-fruit-mix-200g-product.webp",
    category: "Confectionery",
    categorySlug: "confectionery",
  },
  {
    id: 94546,
    name: "Honey Multifloral 500g",
    price: "€2.64",
    moq: 20000,
    privateLabelMoq: 40000,
    certifications: ["IFS"],
    country: "Spain",
    shelfLife: "24 months",
    weight: "500g",
    incoterm: "EXW",
    image: "https://storage.googleapis.com/torg-cms-media/media/original_images/honey-multifloral-500g-product.webp",
    category: "Honey",
    categorySlug: "honey",
  },
  {
    id: 94541,
    name: "Instant Coffee Jar 200g",
    price: "€2.70",
    moq: 20000,
    privateLabelMoq: 40000,
    certifications: ["BRCGS"],
    country: "Vietnam",
    shelfLife: "24 months",
    weight: "200g",
    incoterm: "EXW",
    image: "https://storage.googleapis.com/torg-cms-media/media/original_images/instant-coffee-jar-200g-product.webp",
    category: "Coffee",
    categorySlug: "coffee",
  },
  {
    id: 94512,
    name: "Breadsticks 250g",
    price: "€0.84",
    moq: 20000,
    privateLabelMoq: 40000,
    certifications: ["IFS"],
    country: "Italy",
    shelfLife: "12 months",
    weight: "250g",
    incoterm: "EXW",
    image: "https://storage.googleapis.com/torg-cms-media/media/original_images/breadsticks-250g-product_B7F9GTt.webp",
    category: "Breadsticks",
    categorySlug: "breadsticks",
  },
  {
    id: 94504,
    name: "Pretzel Sticks 200g",
    price: "€0.84",
    moq: 20000,
    privateLabelMoq: 40000,
    certifications: ["IFS"],
    country: "Germany",
    shelfLife: "12 months",
    weight: "200g",
    incoterm: "EXW",
    image: "https://storage.googleapis.com/torg-cms-media/media/original_images/pretzel-sticks-200g-product_Bl6hecI.webp",
    category: "Pretzels",
    categorySlug: "pretzels",
  },
  {
    id: 94502,
    name: "Butter Cookies Tin 454g",
    price: "€3.00",
    moq: 20000,
    privateLabelMoq: 40000,
    certifications: ["IFS"],
    country: "Denmark",
    shelfLife: "18 months",
    weight: "454g",
    incoterm: "EXW",
    image: "https://storage.googleapis.com/torg-cms-media/media/original_images/butter-cookies-tin-454g-product.webp",
    category: "Biscuits",
    categorySlug: "biscuits",
  },
  {
    id: 94493,
    name: "Apricot Jam 370g",
    price: "€1.14",
    moq: 20000,
    privateLabelMoq: 40000,
    certifications: ["IFS"],
    country: "Poland",
    shelfLife: "24 months",
    weight: "370g",
    incoterm: "EXW",
    image: "https://storage.googleapis.com/torg-cms-media/media/original_images/apricot-jam-370g-product.webp",
    category: "Jam",
    categorySlug: "jam",
  },
  {
    id: 94492,
    name: "Strawberry Jam 370g",
    price: "€1.14",
    moq: 20000,
    privateLabelMoq: 40000,
    certifications: ["IFS"],
    country: "Poland",
    shelfLife: "24 months",
    weight: "370g",
    incoterm: "EXW",
    image: "https://storage.googleapis.com/torg-cms-media/media/original_images/strawberry-jam-370g-product_Qo6dnex.webp",
    category: "Jam",
    categorySlug: "jam",
  },
  {
    id: 94490,
    name: "Hazelnut Cocoa spreads 400g",
    price: "€1.68",
    moq: 20000,
    privateLabelMoq: 40000,
    certifications: ["IFS"],
    country: "Italy",
    shelfLife: "18 months",
    weight: "400g",
    incoterm: "EXW",
    image: "https://storage.googleapis.com/torg-cms-media/media/original_images/hazelnut-cocoa-spreads-400g-product.webp",
    category: "Chocolate Spreads",
    categorySlug: "chocolate-spreads",
  },
  {
    id: 94488,
    name: "Peanut Butter Crunchy 340g",
    price: "€1.44",
    moq: 20000,
    privateLabelMoq: 40000,
    certifications: ["BRCGS"],
    country: "Netherlands",
    shelfLife: "18 months",
    weight: "340g",
    incoterm: "EXW",
    image: "https://storage.googleapis.com/torg-cms-media/media/original_images/peanut-butter-crunchy-340g-product.webp",
    category: "Peanut Butter",
    categorySlug: "peanut-butter",
  },
  {
    id: 94487,
    name: "Peanut Butter Smooth 340g",
    price: "€1.44",
    moq: 20000,
    privateLabelMoq: 40000,
    certifications: ["BRCGS"],
    country: "Netherlands",
    shelfLife: "18 months",
    weight: "340g",
    incoterm: "EXW",
    image: "https://storage.googleapis.com/torg-cms-media/media/original_images/peanut-butter-smooth-340g-product_YPkGVbu.webp",
    category: "Peanut Butter",
    categorySlug: "peanut-butter",
  },
  {
    id: 94479,
    name: "Ready Meal – Curry with Rice 350g",
    price: "€1.62",
    moq: 20000,
    privateLabelMoq: null,
    certifications: ["IFS"],
    country: "India",
    shelfLife: "12 months",
    weight: "350g",
    incoterm: "EXW",
    image: "https://storage.googleapis.com/torg-cms-media/media/original_images/ready-meal-curry-with-rice-350g-product_V0x41TB.webp",
    category: "Ready Meals",
    categorySlug: "ready-meals",
  },
  {
    id: 94478,
    name: "Ready Meal – Pasta Bolognese 350g",
    price: "€1.62",
    moq: 20000,
    privateLabelMoq: null,
    certifications: ["IFS"],
    country: "Italy",
    shelfLife: "12 months",
    weight: "350g",
    incoterm: "EXW",
    image: "https://storage.googleapis.com/torg-cms-media/media/original_images/ready-meal-pasta-bolognese-350g-product_LN2NyT0.webp",
    category: "Ready Meals",
    categorySlug: "ready-meals",
  },
  {
    id: 94475,
    name: "Instant Soup Vegetable 4x20g 80g",
    price: "€1.20",
    moq: 20000,
    privateLabelMoq: 40000,
    certifications: ["IFS"],
    country: "Germany",
    shelfLife: "12 months",
    weight: "80g",
    incoterm: "EXW",
    image: "https://storage.googleapis.com/torg-cms-media/media/original_images/instant-soup-vegetable-4x20g-80g-product.webp",
    category: "Instant Food",
    categorySlug: "instant-food",
  },
  {
    id: 94472,
    name: "Earl Grey Tea 50 Bags 100g",
    price: "€1.02",
    moq: 20000,
    privateLabelMoq: 40000,
    certifications: ["IFS"],
    country: "Sri Lanka",
    shelfLife: "24 months",
    weight: "100g",
    incoterm: "EXW",
    image: "https://storage.googleapis.com/torg-cms-media/media/original_images/earl-grey-tea-50-bags-100g-product.webp",
    category: "Drinks",
    categorySlug: "drinks",
  },
];

const ITEMS_PER_PAGE = 20;
const TOTAL_PRODUCTS = 7010; // as per original
const TOTAL_PAGES = 351;

// Generate a large array by repeating original products enough times to cover all pages
const generateFullProductList = () => {
  const neededItems = TOTAL_PAGES * ITEMS_PER_PAGE;
  const fullList = [];
  for (let i = 0; i < neededItems; i++) {
    fullList.push({
      ...originalProducts[i % originalProducts.length],
      id: originalProducts[i % originalProducts.length].id + i * 1000, // ensure unique IDs for keys
    });
  }
  return fullList;
};

const allProducts = generateFullProductList();

export default function WholesaleProductsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  // Reset to page 1 when search term changes (optional)
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm]);

  // Filter products based on search term (simple name match)
  const filteredProducts = allProducts.filter((product) =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalFilteredPages = Math.ceil(filteredProducts.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const paginatedProducts = filteredProducts.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalFilteredPages) {
      setCurrentPage(page);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  // Generate page numbers to display (e.g., 1 ... 4 5 6 ... 351)
  const getPageNumbers = () => {
    const pages = [];
    const maxVisible = 5;
    if (totalFilteredPages <= maxVisible) {
      for (let i = 1; i <= totalFilteredPages; i++) pages.push(i);
    } else {
      pages.push(1);
      if (currentPage > 3) pages.push("...");
      const start = Math.max(2, currentPage - 1);
      const end = Math.min(totalFilteredPages - 1, currentPage + 1);
      for (let i = start; i <= end; i++) pages.push(i);
      if (currentPage < totalFilteredPages - 2) pages.push("...");
      pages.push(totalFilteredPages);
    }
    return pages;
  };

  return (
    <main className="flex-grow bg-white">
      <div className="p-6 space-y-8 max-w-7xl mx-auto">
        <section>
          <h1 className="text-5xl font-bold mb-6 text-black">All Wholesale Products</h1>
          <p className="text-lg text-gray-600">
            Browse our complete catalog of wholesale products. Find the perfect
            bulk items for your business needs.
          </p>
        </section>

        <section>
          <div className="mb-8">
            <div className="flex items-center gap-3">
              <div className="relative flex-1">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <svg
                    className="h-5 w-5 text-gray-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                    />
                  </svg>
                </div>
                <input
                  placeholder="Search products..."
                  className="block w-full bg-white text-black pl-10 pr-12 py-3 border border-gray-300 rounded-lg leading-5 placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-blue-500 focus:border-blue-500 text-lg"
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <button
                disabled
                className="new-btn btn-blue rounded-full font-bold px-10 py-3 disabled:opacity-50 disabled:cursor-not-allowed"
                style={{ minWidth: "132px" }}
              >
                Search
              </button>
            </div>
          </div>
        </section>

        <section>
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-4xl font-semibold text-black">
              Products ({filteredProducts.length} total)
            </h2>
            <div className="text-sm text-gray-700">
              Page {currentPage} of {totalFilteredPages}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {paginatedProducts.map((product) => (
              <div
                key={product.id}
                className="group relative text-black bg-white/80 backdrop-blur-sm rounded-lg overflow-hidden shadow-[0px_1px_4px_1px_#6787AD10] hover:shadow-[0px_2px_8px_2px_#6787AD15] transition-all duration-300 flex flex-col h-full"
              >
                <div className="relative overflow-hidden w-full h-[200px] bg-gray-50">
                  <a
                    className="block h-full w-full"
                    href={`/products/${product.name
                      .toLowerCase()
                      .replace(/\s+/g, "-")}`}
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover object-center transition-transform duration-200 group-hover:scale-[1.02]"
                    />
                  </a>
                </div>
                <div className="flex flex-col flex-1 p-4 gap-2">
                  <h3 className="text-lg font-semibold text-gray-900 line-clamp-2">
                    <a
                      className="hover:text-blue-600 transition-colors"
                      href={`/products/${product.name
                        .toLowerCase()
                        .replace(/\s+/g, "-")}`}
                    >
                      {product.name}
                    </a>
                  </h3>
                  <p className="text-xl font-bold text-blue-600">
                    {product.price}
                  </p>
                  <div className="text-sm text-gray-600 mb-2">
                    <div>MOQ: {product.moq.toLocaleString()} units</div>
                    {product.privateLabelMoq && (
                      <div>
                        Private Label: {product.privateLabelMoq.toLocaleString()}{" "}
                        units
                      </div>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-1 mb-4">
                    {product.certifications.map((cert) => (
                      <div
                        key={cert}
                        className="inline-flex items-center gap-1 bg-transparent text-blue-600 border border-blue-200 px-2 py-1 rounded-full text-xs"
                      >
                        <svg
                          className="w-3 h-3"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path
                            fillRule="evenodd"
                            d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                            clipRule="evenodd"
                          />
                        </svg>
                        {cert}
                      </div>
                    ))}
                    <div className="inline-flex items-center gap-1 bg-transparent text-blue-600 border border-blue-200 px-2 py-1 rounded-full text-xs">
                      <svg
                        className="w-3 h-3"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                          clipRule="evenodd"
                        />
                      </svg>
                      {product.country}
                    </div>
                    <div className="inline-flex items-center gap-1 bg-transparent text-blue-600 border border-blue-200 px-2 py-1 rounded-full text-xs">
                      <svg
                        className="w-3 h-3"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z"
                          clipRule="evenodd"
                        />
                      </svg>
                      {product.shelfLife}
                    </div>
                    <div className="inline-flex items-center gap-1 bg-transparent text-blue-600 border border-blue-200 px-2 py-1 rounded-full text-xs">
                      <svg
                        className="w-3 h-3"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z" />
                      </svg>
                      {product.weight}
                    </div>
                    <div className="inline-flex items-center gap-1 bg-transparent text-blue-600 border border-blue-200 px-2 py-1 rounded-full text-xs">
                      <svg
                        className="w-3 h-3"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M8.433 7.418c.155-.103.346-.196.567-.267v1.698a2.305 2.305 0 01-.567-.267C8.07 8.34 8 8.114 8 8c0-.114.07-.34.433-.582zM11 12.849v-1.698c.22.071.412.164.567.267.364.243.433.468.433.582 0 .114-.07.34-.433.582a2.305 2.305 0 01-.567.267z" />
                        <path
                          fillRule="evenodd"
                          d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-13a1 1 0 10-2 0v.092a4.535 4.535 0 00-1.676.662C6.602 6.234 6 7.009 6 8c0 .99.602 1.765 1.324 2.246.48.32 1.054.545 1.676.662v1.941c-.391-.127-.68-.317-.843-.504a1 1 0 10-1.51 1.31c.562.649 1.413 1.076 2.353 1.253V15a1 1 0 102 0v-.092a4.535 4.535 0 001.676-.662C13.398 13.766 14 12.991 14 12c0-.99-.602-1.765-1.324-2.246A4.535 4.535 0 0011 9.092V7.151c.391.127.68.317.843.504a1 1 0 101.511-1.31c-.563-.649-1.413-1.076-2.354-1.253V5z"
                          clipRule="evenodd"
                        />
                      </svg>
                      {product.incoterm}
                    </div>
                  </div>
                  <div className="absolute top-2 right-2 z-10">
                    <div className="flex flex-wrap gap-1">
                      <a
                        className="inline-block"
                        href={`/wholesale/${product.categorySlug}`}
                      >
                        <div
                          className="inline-flex items-center rounded-full font-medium px-2 py-1 text-xs cursor-pointer hover:opacity-80 transition-opacity"
                          style={{
                            backgroundColor: "white",
                            color: "#06b1fa",
                            borderColor: "#06b1fa",
                            borderWidth: "1px",
                            borderStyle: "solid",
                          }}
                        >
                          {product.category}
                        </div>
                      </a>
                    </div>
                  </div>
                  <div className="mb-3">
                    <div className="flex items-center gap-2 mb-1">
                      <label className="text-sm font-medium text-gray-700">
                        Quantity (units):
                      </label>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        disabled
                        className="rounded-full font-semibold text-sm border w-6 h-6 flex items-center justify-center bg-gray-100 text-gray-400 border-gray-300 cursor-not-allowed"
                      >
                        <svg
                          className="w-3 h-3"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M20 12H4"
                          />
                        </svg>
                      </button>
                      <input
                        className="border rounded p-2 w-20 text-center text-sm"
                        type="number"
                        defaultValue={product.moq}
                      />
                      <button className="bg-white text-blue-600 rounded-full hover:bg-gray-100 font-semibold text-sm border border-blue-600 w-6 h-6 flex items-center justify-center">
                        <svg
                          className="w-3 h-3"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M12 4v16m8-8H4"
                          />
                        </svg>
                      </button>
                    </div>
                  </div>
                  <a
                    className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium h-9 px-3 w-full mt-auto bg-gradient-primary text-primary-foreground shadow-card hover:shadow-elevated hover:-translate-y-0.5 transition-all group/btn"
                    href={`https://app.usetorg.com/sign-up?type=Buyer&mode=Access%20-%20Signup&offer_product_id=${product.id}&quantity=${product.moq}`}
                  >
                    Submit Request
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="lucide lucide-arrow-right ml-1.5 h-3.5 w-3.5 transition-base group-hover/btn:translate-x-0.5"
                    >
                      <path d="M5 12h14" />
                      <path d="m12 5 7 7-7 7" />
                    </svg>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Pagination */}
        <div className="flex flex-col sm:flex-row items-center justify-center sm:justify-between gap-4 mt-8 mb-12 px-1">
          <div className="flex-shrink-0">
            <button
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              className="flex flex-row items-center gap-1 cursor-pointer hover:underline disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <div className="rotate-180">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </div>
              Previous
            </button>
          </div>
          <div className="flex-1 flex justify-center">
            <ul className="flex flex-wrap justify-center items-center gap-2">
              {getPageNumbers().map((page, idx) => (
                <li key={idx}>
                  {page === "..." ? (
                    <span className="px-3 py-2 text-sm text-gray-500">...</span>
                  ) : (
                    <button
                      onClick={() => handlePageChange(Number(page))}
                      className={`px-3 py-2 text-sm font-medium rounded-md transition ${currentPage === page
                          ? "text-white bg-blue-600 border border-blue-600"
                          : "text-gray-500 bg-white border border-gray-300 hover:bg-gray-50 hover:text-gray-700"
                        }`}
                    >
                      {page}
                    </button>
                  )}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex-shrink-0">
            <button
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalFilteredPages}
              className="flex flex-row items-center gap-1 cursor-pointer hover:underline disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Next
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>

        {/* Contact section */}
        <section className="text-center py-12 bg-gray-50 rounded-lg">
          <h3 className="text-2xl font-semibold text-gray-700 mb-4">
            Need help finding the right products?
          </h3>
          <p className="text-gray-600 mb-6">
            Contact our wholesale experts for personalized assistance.
          </p>
          <a
            href="https://meetings-eu1.hubspot.com/hans-kristian"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors"
          >
            Contact Us
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </a>
        </section>
      </div>
    </main>
  );
}