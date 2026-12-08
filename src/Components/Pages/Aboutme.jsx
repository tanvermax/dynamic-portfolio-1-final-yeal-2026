import React from "react";
import { motion } from "framer-motion";
import { 
  GraduationCap, 
  MapPin, 
  Mail, 
  Target, 
  BookOpen, 
  Building2,
  Quote
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import useCollection from "../../hooks/useCollection";

const Aboutme = () => {
  const { data: about, loading, error } = useCollection("/about");
  const navigate = useNavigate();

  // ---------- LOADING ----------
  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center text-emerald-400 font-mono text-sm">
        <span className="animate-pulse">Loading biography...</span>
      </div>
    );
  }

  // ---------- ERROR ----------
  if (error) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center text-red-400 text-sm">
        Error: {error}
      </div>
    );
  }

  // ---------- EMPTY STATE ----------
  if (!about || (!about.bio1 && !about.name && !about.degree)) {
    return (
      <div className="p-4 md:p-8 max-w-5xl mx-auto min-h-[60vh] flex flex-col justify-center">
        <h1 className="text-emerald-400 font-bold text-2xl tracking-wider mb-6 border-b border-[#30363d] pb-2">
          Biography & Academic Statement
        </h1>
        <div className="text-center py-16 bg-[#161b22] border border-[#30363d] rounded-2xl">
          <BookOpen className="w-12 h-12 text-gray-600 mx-auto mb-4" />
          <p className="text-gray-400 text-sm mb-4">
            No biography data available yet.
          </p>
          <button
            onClick={() => navigate("/admin/about")}
            className="text-xs bg-emerald-600 hover:bg-emerald-500 text-white px-5 py-2.5 rounded-lg font-medium transition shadow-lg shadow-emerald-600/20"
          >
            Add Info via Admin Panel
          </button>
        </div>
      </div>
    );
  }

  // ---------- MAIN ----------
  return (
    <div className="p-4 md:p-8 max-w-6xl mx-auto text-gray-300 space-y-12">
      
      {/* Header Section */}
      <div className="text-center md:text-left border-b border-[#30363d] pb-6">
        <motion.h1 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-2xl md:text-4xl font-extrabold text-white tracking-tight"
        >
          Biography & <span className="text-emerald-400">Academic Statement</span>
        </motion.h1>
        <p className="text-sm text-gray-400 font-mono mt-2 uppercase tracking-widest">
          A brief overview of my journey
        </p>
      </div>

      {/* Bio Paragraphs */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="space-y-6 text-base md:text-lg leading-relaxed text-gray-300 max-w-4xl"
      >
        {[about.bio1, about.bio2, about.bio3].filter(Boolean).map((bio, index) => (
          <div key={index} className="relative pl-6">
            {index === 0 && (
              <Quote className="absolute left-0 top-1 text-emerald-500/30 w-8 h-8 -translate-x-4 -translate-y-2 -z-10" />
            )}
            <p className="border-l-2 pl-4 border-emerald-500/50 bg-[#161b22]/50 p-4 rounded-r-xl hover:bg-[#161b22] transition-colors duration-300">
              {bio}
            </p>
          </div>
        ))}
      </motion.div>

      {/* Academic Overview Card */}
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="relative bg-[#161b22] border border-[#30363d] rounded-3xl p-6 md:p-10 overflow-hidden group hover:border-emerald-500/30 transition-colors duration-500"
      >
        {/* Background Glow */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/5 rounded-full blur-3xl group-hover:bg-emerald-500/10 transition-all duration-500 pointer-events-none" />

        <div className="grid md:grid-cols-5 gap-8 md:gap-12 items-center relative z-10">
          
          {/* Image Section */}
          <div className="md:col-span-2 flex justify-center">
            <div className="relative">
              {/* Image Decorative Ring */}
              <div className="absolute inset-0 border-2 border-dashed border-emerald-500/30 rounded-2xl transform rotate-3 scale-105 -z-10 animate-[spin_20s_linear_infinite]" />
              
              {about.image ? (
                <img
                  src={about.image}
                  alt={about.name || "Profile"}
                  className="h-64 w-64 md:h-72 md:w-72 object-cover rounded-2xl border-2 border-[#30363d] shadow-2xl bg-gray-800 grayscale hover:grayscale-0 transition-all duration-500"
                  onError={(e) => (e.target.style.opacity = 0.3)}
                />
              ) : (
                <div className="h-64 w-64 md:h-72 md:w-72 bg-[#0d1117] rounded-2xl border-2 border-dashed border-[#30363d] flex flex-col items-center justify-center text-gray-500">
                  <BookOpen size={40} className="mb-2 opacity-50" />
                  <span className="text-xs font-mono">No Image</span>
                </div>
              )}
            </div>
          </div>

          {/* Info Section */}
          <div className="md:col-span-3 space-y-6">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-2 flex items-center gap-3">
                Academic Overview
              </h2>
              <div className="w-16 h-1 bg-emerald-500 rounded-full" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {about.degree && (
                <div className="flex items-start gap-3 bg-[#0d1117]/50 p-3 rounded-lg border border-[#30363d]">
                  <GraduationCap className="text-emerald-400 shrink-0 mt-0.5" size={20} />
                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-wider font-semibold mb-0.5">Degree</p>
                    <p className="text-sm font-medium text-gray-200">{about.degree}</p>
                  </div>
                </div>
              )}

              {about.institution && (
                <div className="flex items-start gap-3 bg-[#0d1117]/50 p-3 rounded-lg border border-[#30363d]">
                  <Building2 className="text-sky-400 shrink-0 mt-0.5" size={20} />
                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-wider font-semibold mb-0.5">Institution</p>
                    <p className="text-sm font-medium text-gray-200">{about.institution}</p>
                  </div>
                </div>
              )}

              {about.location && (
                <div className="flex items-start gap-3 bg-[#0d1117]/50 p-3 rounded-lg border border-[#30363d]">
                  <MapPin className="text-rose-400 shrink-0 mt-0.5" size={20} />
                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-wider font-semibold mb-0.5">Location</p>
                    <p className="text-sm font-medium text-gray-200">{about.location}</p>
                  </div>
                </div>
              )}

              {about.email && (
                <div className="flex items-start gap-3 bg-[#0d1117]/50 p-3 rounded-lg border border-[#30363d]">
                  <Mail className="text-amber-400 shrink-0 mt-0.5" size={20} />
                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-wider font-semibold mb-0.5">Primary Email</p>
                    <p className="text-sm font-medium text-gray-200 truncate">{about.email}</p>
                  </div>
                </div>
              )}
            </div>

            {about.focusAreas && (
              <div className="pt-4 border-t border-[#30363d]">
                <div className="flex items-center gap-2 mb-2">
                  <Target className="text-emerald-400" size={18} />
                  <p className="text-sm font-semibold text-gray-200">Focus Areas</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {about.focusAreas.split(',').map((area, i) => (
                    <span key={i} className="text-xs bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 px-3 py-1 rounded-full">
                      {area.trim()}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Aboutme;