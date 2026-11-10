import React from "react";

const Service = () => {
  return (
    <div className="py-8 px-4 max-w-5xl mx-auto text-gray-300 space-y-8">
      <div className="border-b border-gray-800 pb-3 text-center">
        <h1 className="text-2xl md:text-3xl font-bold text-white">
          ACADEMIC QUALIFICATIONS & EXPERIENCE
        </h1>
        <p className="text-xs text-emerald-400 font-mono mt-1">
          Background Summary for Research & Graduate Admissions
        </p>
      </div>

      {/* Executive Summary */}
      <div className="bg-gray-900 border border-gray-800 p-6 rounded-xl border-l-4 border-l-emerald-500">
        <h2 className="text-xl font-bold text-white mb-2">Academic Summary</h2>
        <p className="text-sm text-gray-300 leading-relaxed">
          <strong className="text-white">Tanver Mahidi</strong> — Final-Year CS Undergraduate with extensive full-stack system development experience. Proficient in React.js, Node.js, Express, MongoDB, and RESTful API architecture. Demonstrated ability to deliver large-scale web applications, optimize database queries, and explore Machine Learning applications (XAI).
        </p>
      </div>

      {/* Experience Section */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-white">Technical Experience</h2>

        <div className="bg-gray-900 border border-gray-800 p-6 rounded-xl space-y-3">
          <div className="flex flex-col md:flex-row justify-between md:items-center">
            <h3 className="text-lg font-bold text-white">Full-Stack Web Engineer & Freelance Developer</h3>
            <span className="text-xs text-gray-400 font-mono">2020 – Present</span>
          </div>
          <ul className="text-sm text-gray-300 list-disc pl-5 space-y-1.5">
            <li>Architected and deployed full-stack web applications using the MERN stack with responsive front-end interfaces.</li>
            <li>Implemented secure user authentication (JWT, OAuth), role-based access control, and database schema designs.</li>
            <li>Optimized application performance, reducing page load latency and improving search indexing.</li>
          </ul>
        </div>

        <div className="bg-gray-900 border border-gray-800 p-6 rounded-xl space-y-3">
          <div className="flex flex-col md:flex-row justify-between md:items-center">
            <h3 className="text-lg font-bold text-white">Undergraduate Research Assistant (Focus Areas)</h3>
            <span className="text-xs text-gray-400 font-mono">AI & Web Systems</span>
          </div>
          <ul className="text-sm text-gray-300 list-disc pl-5 space-y-1.5">
            <li>Exploring Explainable AI (XAI) models and their applications in user-facing web tools.</li>
            <li>Investigating distributed system performance and asynchronous task processing.</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Service;