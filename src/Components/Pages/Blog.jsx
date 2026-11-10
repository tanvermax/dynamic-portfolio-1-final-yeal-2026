import React from "react";
import { FaCalendarAlt, FaUser } from "react-icons/fa";

const articles = [
  {
    id: 1,
    title: "Optimizing State Management in Full-Stack React Applications",
    description: "An analysis of component rerendering, Context API vs Redux Toolkit, and strategies for state persistence in large-scale applications.",
    date: "August 2025",
    category: "Software Engineering",
  },
  {
    id: 2,
    title: "Understanding RESTful API Performance & MongoDB Indexing",
    description: "How database index optimization and query execution plans improve API latency and throughput in Node.js microservices.",
    date: "November 2025",
    category: "Backend & Systems",
  },
  {
    id: 3,
    title: "Introduction to Explainable AI (XAI) in Web Interfaces",
    description: "A preliminary look at bringing model interpretability tools into web dashboards for user transparency.",
    date: "January 2026",
    category: "Machine Learning",
  },
];

const Blog = () => {
  return (
    <div className="py-8 px-4 max-w-5xl mx-auto text-gray-300">
      <div className="text-center mb-10 border-b border-gray-800 pb-4">
        <span className="text-emerald-400 text-xs font-mono uppercase tracking-widest">
          Academic & Technical Writing
        </span>
        <h2 className="text-2xl md:text-3xl font-bold text-white mt-1">
          Technical Articles & Insights
        </h2>
        <p className="text-gray-400 text-sm mt-2">
          Notes on Web Architectures, Database Optimization, and System Design.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {articles.map((post) => (
          <div
            key={post.id}
            className="bg-gray-900 border border-gray-800 rounded-xl p-5 flex flex-col justify-between hover:border-emerald-500/50 transition duration-300"
          >
            <div>
              <div className="flex items-center justify-between text-xs text-gray-500 mb-3">
                <span className="text-emerald-400 font-mono">{post.category}</span>
                <span className="flex items-center gap-1">
                  <FaCalendarAlt size={10} /> {post.date}
                </span>
              </div>
              <h3 className="text-base font-bold text-white mb-2 leading-snug">
                {post.title}
              </h3>
              <p className="text-xs text-gray-400 leading-relaxed">
                {post.description}
              </p>
            </div>

            <div className="mt-4 pt-3 border-t border-gray-800 flex items-center justify-between text-xs">
              <span className="flex items-center gap-1 text-gray-400">
                <FaUser size={10} className="text-emerald-400" /> Tanver Mahidi
              </span>
              <span className="text-emerald-400 font-medium">Read Note →</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Blog;