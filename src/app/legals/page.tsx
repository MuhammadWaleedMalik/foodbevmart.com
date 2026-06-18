import Link from "next/link";

export default function LegalsPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-20">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 md:p-16">
          <h1 className="text-4xl font-bold text-[#060A5D] mb-4">Terms and Conditions</h1>
          <p className="text-gray-500 mb-10 pb-6 border-b border-gray-100">Last updated: {new Date().toLocaleDateString()}</p>
          
          <div className="prose prose-blue max-w-none text-gray-600 space-y-6">
            <h2 className="text-2xl font-bold text-[#060A5D] mt-8 mb-4">1. Agreement to Terms</h2>
            <p>
              By accessing our website and using our services, you agree to be bound by these Terms and Conditions and our Privacy Policy. If you do not agree with any part of these terms, you may not use our services.
            </p>

            <h2 className="text-2xl font-bold text-[#060A5D] mt-8 mb-4">2. Intellectual Property Rights</h2>
            <p>
              Other than the content you own, under these Terms, Foodbevmart and/or its licensors own all the intellectual property rights and materials contained in this Website. You are granted a limited license only for purposes of viewing the material contained on this Website.
            </p>

            <h2 className="text-2xl font-bold text-[#060A5D] mt-8 mb-4">3. Restrictions</h2>
            <p>You are specifically restricted from all of the following:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>publishing any Website material in any other media;</li>
              <li>selling, sublicensing and/or otherwise commercializing any Website material;</li>
              <li>publicly performing and/or showing any Website material;</li>
              <li>using this Website in any way that is or may be damaging to this Website;</li>
              <li>using this Website in any way that impacts user access to this Website.</li>
            </ul>

            <h2 className="text-2xl font-bold text-[#060A5D] mt-8 mb-4">4. Limitation of liability</h2>
            <p>
              In no event shall Foodbevmart, nor any of its officers, directors and employees, be held liable for anything arising out of or in any way connected with your use of this Website. Foodbevmart shall not be held liable for any indirect, consequential or special liability arising out of or in any way related to your use of this Website.
            </p>

            <h2 className="text-2xl font-bold text-[#060A5D] mt-8 mb-4">5. Governing Law & Jurisdiction</h2>
            <p>
              These Terms will be governed by and interpreted in accordance with the laws of the State, and you submit to the non-exclusive jurisdiction of the state and federal courts located in the State for the resolution of any disputes.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
