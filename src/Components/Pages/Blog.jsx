import React from "react";
import { CalendarDays, User, ArrowUpRight, PenTool, BookOpen } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import useCollection from "../../hooks/useCollection";

const Blog = () => {
  const { data: blogs, loading, error } = useCollection("/blogs");
  const navigate = useNavigate();

  // ---------- LOADING ----------
  if (loading) {
    return (
      <div className="py-20 flex justify-center items-center text-emerald-400 font-mono text-sm">
        <span className="animate-pulse">Loading articles...</span>
      </div>
    );
  }

  // ---------- ERROR ----------
  if (error) {
    return (
      <div className="py-20 text-center text-red-400 text-sm">
        Error: {error}
      </div>
    );
  }

  // ---------- EMPTY STATE ----------
  if (!blogs || blogs.length === 0) {
    return (
      <div className="py-12 px-4 max-w-6xl mx-auto text-gray-300">
        <div className="text-center mb-10 pb-4">
          <span className="text-emerald-400 text-xs font-mono uppercase tracking-widest">
            Academic & Technical Writing
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white mt-2">
            Technical Articles & Insights
          </h2>
        </div>
        <div className="text-center py-16 bg-[#161b22] border border-[#30363d] rounded-2xl">
          <BookOpen className="w-12 h-12 text-gray-600 mx-auto mb-4" />
          <p className="text-gray-400 text-sm mb-6">
            No articles published yet.
          </p>
          <button
            onClick={() => navigate("/admin/blogs")}
            className="text-xs bg-emerald-600 hover:bg-emerald-500 text-white px-6 py-2.5 rounded-lg font-medium transition shadow-lg shadow-emerald-600/20"
          >
            Add Blogs via Admin Panel
          </button>
        </div>
      </div>
    );
  }

  // ---------- MAIN ----------
  return (
    <div className="py-12 px-4 max-w-6xl mx-auto text-gray-300">
      
      {/* Header Section */}
      <div className="text-center mb-16 relative">
        <motion.div
           initial={{ opacity: 0, y: -10 }}
           animate={{ opacity: 1, y: 0 }}
        >
          <span className="inline-flex items-center gap-2 text-emerald-400 text-xs font-mono uppercase tracking-widest bg-emerald-500/10 border border-emerald-500/20 px-3 py-1.5 rounded-full mb-4">
            <PenTool size={14} /> Academic & Technical Writing
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white">
            Technical <span className="text-emerald-400">Articles & Insights</span>
          </h2>
          <p className="text-gray-400 text-sm mt-4 max-w-2xl mx-auto leading-relaxed">
            Notes on Web Architectures, Database Optimization, and System Design. 
            Exploring the intersection of scalable software and practical development.
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-emerald-500 to-transparent mx-auto mt-6 rounded-full" />
        </motion.div>
      </div>

      {/* Blog Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {blogs.map((post, index) => (
          <motion.article
            key={post._id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="group relative bg-[#161b22] border border-[#30363d] rounded-2xl overflow-hidden hover:border-emerald-500/40 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_8px_30px_rgba(16,185,129,0.08)] flex flex-col p-6"
          >
            {/* Top Meta Info */}
            <div className="flex items-center justify-between text-[11px] text-gray-500 mb-4">
              <span className="text-emerald-400 font-mono font-semibold bg-emerald-500/10 px-2.5 py-1 rounded-md uppercase tracking-wider">
                {post.category || "General"}
              </span>
              <span className="flex items-center gap-1.5 font-mono">
                <CalendarDays size={12} /> {post.date || "Recent"}
              </span>
            </div>

            {/* Content */}
            <div className="flex-1">
              <h3 className="text-lg font-bold text-white mb-3 leading-snug line-clamp-2 group-hover:text-emerald-400 transition-colors">
                {post.title}
              </h3>
              <p className="text-sm text-gray-400 leading-relaxed line-clamp-3">
                {post.description}
              </p>
            </div>

            {/* Divider */}
            <div className="w-full h-px bg-gradient-to-r from-transparent via-[#30363d] to-transparent my-5" />

            {/* Card Footer */}
            <div className="flex items-center justify-between mt-auto">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-full bg-[#21262d] border border-[#30363d] flex items-center justify-center">
                  <User size={12} className="text-emerald-400" />
                </div>
                <span className="text-xs text-gray-400 font-medium">
                  {post.author || "Nokhatro Saha"}
                </span>
              </div>

              {/* Read More Button / Link */}
              {post.link ? (
                <a
                  href={post.link}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1 text-xs font-semibold text-emerald-400 hover:text-emerald-300 transition-colors group/link"
                >
                  Read Article 
                  <ArrowUpRight size={14} className="group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
                </a>
              ) : (
                <span className="text-xs text-gray-600 font-medium italic flex items-center gap-1">
                  Coming soon...
                </span>
              )}
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  );
};

export default Blog;