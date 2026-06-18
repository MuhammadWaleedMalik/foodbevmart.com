import Link from "next/link";

export default function SitemapPage() {
  const sections = [
    {
      title: "Main Pages",
      links: [
        { name: "Home", href: "/" },
        { name: "About Us", href: "/about" },
        { name: "Pricing", href: "/pricing" },
        { name: "Blog", href: "/blog" },
        { name: "Careers", href: "/careers" },
      ]
    },
    {
      title: "For Users",
      links: [
        { name: "For Buyers", href: "/buyers" },
        { name: "For Suppliers", href: "/suppliers" },
        { name: "Login", href: "/login" },
        { name: "Register", href: "/register" },
      ]
    },
    {
      title: "Marketplace",
      links: [
        { name: "All Products", href: "/products" },
        { name: "Categories", href: "/categories" },
        { name: "Wholesale Directory", href: "/wholesale" },
      ]
    },
    {
      title: "Services",
      links: [
        { name: "Procurement Consulting", href: "/lp/procurement-consulting" },
        { name: "Sourcing Agent", href: "/lp/sourcing-agent" },
        { name: "OEM Consulting", href: "/lp/oem-consulting" },
      ]
    },
    {
      title: "Legal",
      links: [
        { name: "Terms & Conditions", href: "/legals" },
        { name: "Privacy Policy", href: "/privacy" },
        { name: "Imprint", href: "/imprint" },
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-20">
      <div className="container mx-auto px-4 max-w-4xl">
        <h1 className="text-4xl font-bold text-[#060A5D] mb-4 text-center">Sitemap</h1>
        <p className="text-gray-500 mb-12 text-center">Navigate through all pages on Foodbevmart.</p>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {sections.map((section, idx) => (
            <div key={idx} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
              <h2 className="text-xl font-bold text-[#060A5D] mb-4 pb-2 border-b border-gray-100">{section.title}</h2>
              <ul className="space-y-3">
                {section.links.map((link, i) => (
                  <li key={i}>
                    <Link href={link.href} className="text-gray-600 hover:text-[#0166FF] hover:underline transition-colors">
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
