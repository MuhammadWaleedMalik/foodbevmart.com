import Link from "next/link";

export default function ImprintPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-20">
      <div className="container mx-auto px-4 max-w-3xl">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 md:p-16 text-center">
          <h1 className="text-4xl font-bold text-[#060A5D] mb-8">Imprint</h1>
          
          <div className="space-y-6 text-gray-600">
            <div>
              <h2 className="font-bold text-[#060A5D] text-lg mb-1">Company Name</h2>
              <p>Foodbevmart GmbH</p>
            </div>
            
            <div>
              <h2 className="font-bold text-[#060A5D] text-lg mb-1">Address</h2>
              <p>Musterstraße 123<br />10115 Berlin<br />Germany</p>
            </div>

            <div>
              <h2 className="font-bold text-[#060A5D] text-lg mb-1">Contact</h2>
              <p>Email: <a href="mailto:contact@foodbevmart.invalid" className="text-[#0166FF] hover:underline">contact@foodbevmart.invalid</a></p>
            </div>

            <div>
              <h2 className="font-bold text-[#060A5D] text-lg mb-1">Managing Directors</h2>
              <p>John Doe, Jane Doe</p>
            </div>

            <div>
              <h2 className="font-bold text-[#060A5D] text-lg mb-1">Commercial Register</h2>
              <p>Amtsgericht Charlottenburg (Berlin)<br />HRB 123456 B</p>
            </div>

            <div>
              <h2 className="font-bold text-[#060A5D] text-lg mb-1">VAT ID</h2>
              <p>DE 123 456 789</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
