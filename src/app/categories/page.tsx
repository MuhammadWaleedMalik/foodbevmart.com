import Link from "next/link";
import { FaArrowRight } from "react-icons/fa";

const topCategories = [
  { name: "Alcoholic Beverages", slug: "alcoholic-beverages", count: 1245 },
  { name: "Appetisers & Snacks", slug: "appetisers-snacks", count: 834 },
  { name: "Bakery", slug: "bakery", count: 2150 },
  { name: "Condiments & Sauces", slug: "condiments-sauces", count: 1542 },
  { name: "Cooking & Baking Ingredients", slug: "cooking-baking-ingredients", count: 3201 },
  { name: "Dairy Products", slug: "dairy-products", count: 954 },
  { name: "Dips & Spreads", slug: "dips-spreads", count: 421 },
  { name: "Fruit & Vegetables", slug: "fruit-vegetables", count: 2843 },
  { name: "Grain, Rice & Cereals", slug: "grain-rice-cereals", count: 1102 },
  { name: "Nuts & Seeds", slug: "nuts-seeds", count: 753 },
];

export default function CategoriesDirectoryPage() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <section className="bg-[#060A5D] text-white py-20 text-center px-4 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] pointer-events-none"></div>
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 relative z-10">Product Categories</h1>
        <p className="text-xl text-blue-100 max-w-2xl mx-auto relative z-10">
          Explore over 5,000 product categories and connect with verified wholesale suppliers globally.
        </p>
      </section>

      {/* Main Content */}
      <section className="py-16 flex-grow">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 md:p-12">
            
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4 border-b border-gray-100 pb-6">
              <h2 className="text-2xl font-bold text-[#060A5D]">Top Categories</h2>
              <div className="relative w-full sm:w-72">
                <input 
                  type="text" 
                  placeholder="Search categories..." 
                  className="w-full pl-4 pr-10 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0166FF]/20 focus:border-[#0166FF] transition-all"
                />
                <svg className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {topCategories.map((category) => (
                <Link 
                  href={`/category/${category.slug}`} 
                  key={category.slug}
                  className="group flex items-center justify-between p-5 rounded-xl border border-gray-100 hover:border-[#0166FF] hover:shadow-md bg-gray-50 hover:bg-[#F9FBFE] transition-all duration-300"
                >
                  <div>
                    <h3 className="font-bold text-[#060A5D] group-hover:text-[#0166FF] transition-colors mb-1">{category.name}</h3>
                    <p className="text-xs text-gray-500">{category.count.toLocaleString()} Suppliers</p>
                  </div>
                  <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center shadow-sm text-gray-400 group-hover:text-[#0166FF] group-hover:bg-[#E3F0FF] transition-all duration-300 transform group-hover:translate-x-1">
                    <FaArrowRight className="w-3 h-3" />
                  </div>
                </Link>
              ))}
            </div>

            <div className="mt-16 text-center">
              <p className="text-gray-500 mb-6">Can&apos;t find what you&apos;re looking for?</p>
              <Link href="/quote" className="inline-flex h-12 items-center justify-center rounded-xl bg-[#0166FF] px-8 text-sm font-bold text-white shadow-lg hover:bg-[#0052cc] transition-all duration-300">
                Submit a Sourcing Request
              </Link>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
