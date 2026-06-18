import Link from "next/link";
import { FaMapMarkerAlt } from "react-icons/fa";

export default function CareersPage() {
  const jobs = [
    { title: "Senior Backend Engineer", dept: "Engineering", location: "Berlin, DE (Hybrid)", type: "Full-time" },
    { title: "Product Marketing Manager", dept: "Marketing", location: "Remote, EU", type: "Full-time" },
    { title: "B2B Sales Representative", dept: "Sales", location: "London, UK", type: "Full-time" },
    { title: "Data Analyst", dept: "Data", location: "Berlin, DE", type: "Full-time" }
  ];

  return (
    <div className="flex flex-col w-full min-h-screen bg-white">
      {/* Hero */}
      <section className="bg-[#060A5D] text-white py-24 text-center px-4">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">Build the future of B2B trade</h1>
        <p className="text-xl text-blue-100 max-w-2xl mx-auto mb-10">
          Join our mission to connect millions of buyers and suppliers globally. We are looking for passionate builders to join our team.
        </p>
        <a href="#positions" className="inline-block px-8 py-4 bg-[#0166FF] rounded-xl font-bold hover:bg-[#0052cc] transition-colors shadow-lg">
          View Open Positions
        </a>
      </section>

      {/* Culture */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-[#060A5D] mb-4">Why work with us?</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">We offer competitive salaries, equity, remote flexibility, and a culture of ownership.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 text-center">
              <div className="text-4xl mb-4">🌍</div>
              <h3 className="font-bold text-[#060A5D] text-xl mb-2">Remote-First</h3>
              <p className="text-gray-600 text-sm">Work from anywhere in Europe. We trust you to deliver, wherever you are.</p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 text-center">
              <div className="text-4xl mb-4">🚀</div>
              <h3 className="font-bold text-[#060A5D] text-xl mb-2">High Growth</h3>
              <p className="text-gray-600 text-sm">Join a fast-growing startup backed by top-tier investors. Grow your career with us.</p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 text-center">
              <div className="text-4xl mb-4">💪</div>
              <h3 className="font-bold text-[#060A5D] text-xl mb-2">Ownership</h3>
              <p className="text-gray-600 text-sm">Take charge of huge projects. We value impact and execution over bureaucracy.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Open Positions */}
      <section id="positions" className="py-24 bg-white">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="text-3xl font-bold text-[#060A5D] mb-10 text-center">Open Positions</h2>
          <div className="space-y-4">
            {jobs.map((job, i) => (
              <div key={i} className="flex flex-col md:flex-row justify-between items-start md:items-center p-6 border border-gray-200 rounded-xl hover:border-[#0166FF] hover:shadow-md transition-all group">
                <div className="mb-4 md:mb-0">
                  <h3 className="text-xl font-bold text-[#060A5D] group-hover:text-[#0166FF] transition-colors">{job.title}</h3>
                  <div className="flex gap-4 text-sm text-gray-500 mt-2">
                    <span>{job.dept}</span>
                    <span className="flex items-center gap-1"><FaMapMarkerAlt /> {job.location}</span>
                    <span>{job.type}</span>
                  </div>
                </div>
                <button className="px-6 py-2 bg-[#E3F0FF] text-[#0166FF] font-bold rounded-lg hover:bg-[#0166FF] hover:text-white transition-colors">
                  Apply Now
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
