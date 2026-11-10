import React from "react";
import { motion } from "framer-motion";
import { IoIosArrowForward } from "react-icons/io";
import { useNavigate } from "react-router-dom";
import useCollection from "../../hooks/useCollection";

const Aboutme = () => {
  const { data: about, loading, error } = useCollection("/about");
  const navigate = useNavigate();

  // ---------- LOADING ----------
  if (loading) {
    return (
      <div className="p-4 md:p-8 max-w-5xl mx-auto text-emerald-400 font-mono text-sm">
        Loading biography...
      </div>
    );
  }

  // ---------- ERROR ----------
  if (error) {
    return (
      <div className="p-4 md:p-8 max-w-5xl mx-auto text-red-400 text-sm">
        Error: {error}
      </div>
    );
  }

  // ---------- EMPTY STATE ----------
  if (!about || (!about.bio1 && !about.name && !about.degree)) {
    return (
      <div className="p-4 md:p-8 max-w-5xl mx-auto">
        <h1 className="text-emerald-400 font-bold text-2xl tracking-wider mb-6 border-b border-gray-700 pb-2">
          BIOGRAPHY & ACADEMIC STATEMENT
        </h1>
        <div className="text-center py-12 bg-gray-900/40 border border-gray-800 rounded-xl">
          <p className="text-gray-400 text-sm mb-4">
            No biography data yet.
          </p>
          <button
            onClick={() => navigate("/admin/about")}
            className="text-xs bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2 rounded-md font-medium transition"
          >
            Add About Info via Admin Panel
          </button>
        </div>
      </div>
    );
  }

  // ---------- MAIN ----------
  return (
    <div className="p-4 md:p-8 max-w-5xl mx-auto text-gray-300">
      <h1 className="text-emerald-400 font-bold text-2xl tracking-wider mb-6 border-b border-gray-700 pb-2">
        BIOGRAPHY & ACADEMIC STATEMENT
      </h1>

      {/* Bio Paragraphs */}
      <div className="space-y-4 text-base md:text-lg leading-relaxed text-gray-300">
        {about.bio1 && (
          <p className="border-l-4 pl-4 border-emerald-500 bg-gray-900/40 p-3 rounded-r-md">
            {about.bio1}
          </p>
        )}
        {about.bio2 && (
          <p className="border-l-4 pl-4 border-emerald-500 bg-gray-900/40 p-3 rounded-r-md">
            {about.bio2}
          </p>
        )}
        {about.bio3 && (
          <p className="border-l-4 pl-4 border-emerald-500 bg-gray-900/40 p-3 rounded-r-md">
            {about.bio3}
          </p>
        )}
      </div>

      {/* Academic Overview */}
      <div className="py-10 text-white">
        <div className="grid md:grid-cols-2 gap-8 items-center bg-gray-900/60 p-6 rounded-xl border border-gray-800">
          {/* Image */}
          <div className="flex justify-center">
            {about.image ? (
              <img
                src={about.image}
                alt={about.email || "Profile"}
                className="h-72 w-72 object-cover rounded-xl border-2 border-emerald-500/30 shadow-xl bg-gray-800"
                onError={(e) => (e.target.style.opacity = 0.3)}
              />
            ) : (
              <div className="h-72 w-72 bg-gray-800 rounded-xl border-2 border-gray-700 flex items-center justify-center text-gray-600 text-xs">
                No Image
              </div>
            )}
          </div>

          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-xl md:text-2xl font-bold text-white mb-4">
              Academic Overview
            </h2>

            <div className="space-y-3 text-sm md:text-base text-gray-300">
              {about.degree && (
                <p className="flex items-center gap-3">
                  <IoIosArrowForward className="text-emerald-400 shrink-0" />
                  <span className="font-semibold text-gray-200">Degree:</span>{" "}
                  {about.degree}
                </p>
              )}
              {about.institution && (
                <p className="flex items-center gap-3">
                  <IoIosArrowForward className="text-emerald-400 shrink-0" />
                  <span className="font-semibold text-gray-200">
                    Institution:
                  </span>{" "}
                  {about.institution}
                </p>
              )}
              {about.location && (
                <p className="flex items-center gap-3">
                  <IoIosArrowForward className="text-emerald-400 shrink-0" />
                  <span className="font-semibold text-gray-200">
                    Location:
                  </span>{" "}
                  {about.location}
                </p>
              )}
              {about.email && (
                <p className="flex items-center gap-3">
                  <IoIosArrowForward className="text-emerald-400 shrink-0" />
                  <span className="font-semibold text-gray-200">
                    Primary Email:
                  </span>{" "}
                  {about.email}
                </p>
              )}
              {about.focusAreas && (
                <p className="flex items-center gap-3">
                  <IoIosArrowForward className="text-emerald-400 shrink-0" />
                  <span className="font-semibold text-gray-200">
                    Focus Areas:
                  </span>{" "}
                  {about.focusAreas}
                </p>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Aboutme;