import Link from "next/link";
import { FaArrowRight } from "react-icons/fa";

export default function BlogPage() {
  const posts = [
    { title: "Top 10 Food Trends for 2025", category: "Market Insights", date: "Oct 12, 2024", img: "https://storage.googleapis.com/torg-cms-media/media/original_images/frozen-meat.jpg" },
    { title: "How to negotiate MOQ with suppliers", category: "Sourcing Guide", date: "Oct 05, 2024", img: "https://storage.googleapis.com/torg-cms-media/media/original_images/cereal-bars.jpg" },
    { title: "The rise of Private Label in Europe", category: "Industry News", date: "Sep 28, 2024", img: "https://storage.googleapis.com/torg-cms-media/media/original_images/tomato-sauce.jpg" },
    { title: "Understanding IFS and BRC certifications", category: "Compliance", date: "Sep 20, 2024", img: "https://storage.googleapis.com/torg-cms-media/media/original_images/organic.jpg" },
    { title: "Why Vegan alternatives are taking over retail", category: "Market Insights", date: "Sep 15, 2024", img: "https://storage.googleapis.com/torg-cms-media/media/original_images/vegan.jpg" },
    { title: "Supply Chain Disruptions: How to prepare", category: "Logistics", date: "Sep 01, 2024", img: "https://storage.googleapis.com/torg-cms-media/media/original_images/pasta.jpg" }
  ];

  return (
    <div className="flex flex-col w-full min-h-screen bg-gray-50">
      {/* Header */}
      <section className="bg-white py-20 border-b border-gray-200">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-[#060A5D] mb-4">The Procurement Blog</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Insights, guides, and news for modern B2B buyers and suppliers.
          </p>
        </div>
      </section>

      {/* Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post, i) => (
              <div key={i} className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group cursor-pointer flex flex-col">
                <div className="h-48 overflow-hidden bg-gray-100 relative">
                  <img src={post.img} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-[#0166FF]">
                    {post.category}
                  </div>
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <p className="text-xs text-gray-400 mb-2">{post.date}</p>
                  <h3 className="text-xl font-bold text-[#060A5D] mb-4 group-hover:text-[#0166FF] transition-colors leading-tight">{post.title}</h3>
                  <div className="mt-auto flex items-center text-sm font-bold text-[#0166FF]">
                    Read article <FaArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-16 text-center">
            <button className="px-8 py-3 rounded-xl border-2 border-[#0166FF] text-[#0166FF] font-bold hover:bg-[#0166FF] hover:text-white transition-colors">
              Load More
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
