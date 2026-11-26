import React from "react";
import { FaCalendarAlt, FaUser, FaExternalLinkAlt } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import useCollection from "../../hooks/useCollection";

const Blog = () => {
  const { data: blogs, loading, error } = useCollection("/blogs");
  const navigate = useNavigate();

  // ---------- LOADING ----------
  if (loading) {
    return (
      <div className="py-8 px-4 max-w-5xl mx-auto text-emerald-400 font-mono text-sm">
        Loading articles...
      </div>
    );
  }

  // ---------- ERROR ----------
  if (error) {
    return (
      <div className="py-8 px-4 max-w-5xl mx-auto text-red-400 text-sm">
        Error: {error}
      </div>
    );
  }

  // ---------- EMPTY STATE ----------
  if (!blogs || blogs.length === 0) {
    return (
      <div className="py-8 px-4 max-w-5xl mx-auto text-gray-300">
        <div className="text-center mb-10 border-b border-gray-800 pb-4">
          <span className="text-emerald-400 text-xs font-mono uppercase tracking-widest">
            Academic & Technical Writing
          </span>
          <h2 className="text-2xl md:text-3xl font-bold text-white mt-1">
            Technical Articles & Insights
          </h2>
        </div>
        <div className="text-center py-12 bg-gray-900/40 border border-gray-800 rounded-xl">
          <p className="text-gray-400 text-sm mb-4">
            No articles published yet.
          </p>
          <button
            onClick={() => navigate("/admin/blogs")}
            className="text-xs bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2 rounded-md font-medium transition"
          >
            Add Blogs via Admin Panel
          </button>
        </div>
      </div>
    );
  }

  // ---------- MAIN ----------
  return (
    <div className="py-8 px-4 max-w-5xl mx-auto text-gray-300">
      {/* Header */}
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

      {/* Blog Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {blogs.map((post) => (
          <div
            key={post._id}
            className="bg-gray-900 border border-gray-800 rounded-xl p-5 flex flex-col justify-between hover:border-emerald-500/50 transition duration-300"
          >
            <div>
              <div className="flex items-center justify-between text-xs text-gray-500 mb-3">
                <span className="text-emerald-400 font-mono">
                  {post.category || "General"}
                </span>
                <span className="flex items-center gap-1">
                  <FaCalendarAlt size={10} /> {post.date || "Recent"}
                </span>
              </div>
              
              <h3 className="text-base font-bold text-white mb-2 leading-snug line-clamp-2">
                {post.title}
              </h3>
              
              <p className="text-xs text-gray-400 leading-relaxed line-clamp-3">
                {post.description}
              </p>
            </div>

            {/* Card Footer */}
            <div className="mt-4 pt-3 border-t border-gray-800 flex items-center justify-between text-xs">
              <span className="flex items-center gap-1 text-gray-400">
                <FaUser size={10} className="text-emerald-400" /> 
                {post.author || "Nokhatro Saha"}
              </span>

              {/* যদি লিংক থাকে তবে Read Note-এ ক্লিক করলে নতুন ট্যাবে যাবে */}
              {/* {post.link ? (
                <a
                  href={post.link}
                  target="_blank"
                  rel="noreferrer"
                  className="text-emerald-400 font-medium hover:underline flex items-center gap-1"
                >
                  Read Note <FaExternalLinkAlt size={10} />
                </a>
              ) : (
                <span className="text-gray-500 font-medium italic">
                  Coming soon
                </span>
              )} */}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Blog;