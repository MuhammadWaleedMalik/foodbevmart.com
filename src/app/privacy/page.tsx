import Link from "next/link";

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-20">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 md:p-16">
          <h1 className="text-4xl font-bold text-[#060A5D] mb-4">Privacy Policy</h1>
          <p className="text-gray-500 mb-10 pb-6 border-b border-gray-100">Last updated: {new Date().toLocaleDateString()}</p>
          
          <div className="prose prose-blue max-w-none text-gray-600 space-y-6">
            <h2 className="text-2xl font-bold text-[#060A5D] mt-8 mb-4">1. Information We Collect</h2>
            <p>
              We collect information that you provide directly to us, such as when you create or modify your account, request services, contact customer support, or otherwise communicate with us. This information may include: name, email, phone number, postal address, profile picture, payment method, and other information you choose to provide.
            </p>

            <h2 className="text-2xl font-bold text-[#060A5D] mt-8 mb-4">2. How We Use Information</h2>
            <p>We may use the information we collect about you to:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Provide, maintain, and improve our Services;</li>
              <li>Perform internal operations, including troubleshooting, data analysis, testing, and research;</li>
              <li>Send you communications we think will be of interest to you;</li>
              <li>Personalize and improve the Services.</li>
            </ul>

            <h2 className="text-2xl font-bold text-[#060A5D] mt-8 mb-4">3. Sharing of Information</h2>
            <p>
              We may share the information we collect about you as described in this Statement or as described at the time of collection or sharing, including as follows:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>With third-party vendors, consultants and other service providers who need access to such information to carry out work on our behalf;</li>
              <li>In response to a request for information by a competent authority if we believe disclosure is in accordance with, or is otherwise required by, any applicable law, regulation, or legal process;</li>
              <li>With law enforcement officials, government authorities, or other third parties if we believe your actions are inconsistent with our user agreements or policies.</li>
            </ul>

            <h2 className="text-2xl font-bold text-[#060A5D] mt-8 mb-4">4. Security</h2>
            <p>
              We take reasonable measures to help protect information about you from loss, theft, misuse and unauthorized access, disclosure, alteration and destruction.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
