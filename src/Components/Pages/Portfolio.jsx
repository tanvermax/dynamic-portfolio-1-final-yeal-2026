import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Github, X, Layers, AlertCircle, Lightbulb } from "lucide-react";
import useCollection from "../../hooks/useCollection";

const Portfolio = () => {
  const { data: projects, loading, error } = useCollection("/projects");
  const [selectedProject, setSelectedProject] = useState(null);
  const navigate = useNavigate();

  // ---------- LOADING ----------
  if (loading) {
    return (
      <div className="py-20 flex justify-center items-center text-emerald-400 font-mono text-sm">
        <span className="animate-pulse">Loading projects...</span>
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

  // ---------- EMPTY ----------
  if (!projects || projects.length === 0) {
    return (
      <div className="py-8 px-4 max-w-6xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-bold text-center text-white mb-8 border-b border-[#30363d] pb-4">
          Selected Technical Projects
        </h2>
        <div className="text-center py-16 bg-[#161b22] border border-[#30363d] rounded-2xl">
          <Layers className="w-12 h-12 text-gray-600 mx-auto mb-4" />
          <p className="text-gray-400 text-sm mb-4">
            No projects added yet.
          </p>
          <button
            onClick={() => navigate("/admin/projects")}
            className="text-xs bg-emerald-600 hover:bg-emerald-500 text-white px-5 py-2.5 rounded-lg font-medium transition"
          >
            Add Projects via Admin Panel
          </button>
        </div>
      </div>
    );
  }

  // ---------- MAIN ----------
  return (
    <div className="py-12 px-4 max-w-6xl mx-auto">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">
          Selected <span className="text-emerald-400">Technical Projects</span>
        </h2>
        <p className="text-sm text-gray-400 font-mono mt-3 uppercase tracking-widest">
          A showcase of my recent work
        </p>
        <div className="w-24 h-1 bg-emerald-500 mx-auto mt-4 rounded-full opacity-50" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <motion.div
            key={project._id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="group relative bg-[#161b22] border border-[#30363d] rounded-2xl overflow-hidden hover:border-emerald-500/40 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_8px_30px_rgba(16,185,129,0.1)] flex flex-col"
          >
            {/* Image Container */}
            <div className="relative h-52 overflow-hidden bg-[#0d1117]">
              {project.image ? (
                <img
                  src={project.image}
                  alt={project.name}
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                  onError={(e) => (e.target.style.opacity = 0.3)}
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-gray-600 text-xs">
                  No Image
                </div>
              )}
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#161b22] to-transparent opacity-80" />
            </div>

            {/* Content */}
            <div className="p-6 flex-1 flex flex-col justify-between relative z-10 -mt-10">
              <div>
                <div className="flex gap-2 flex-wrap mb-3">
                  {project.techStack?.split(',').slice(0, 3).map((tech, i) => (
                    <span key={i} className="text-[10px] font-mono bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 px-2.5 py-1 rounded-md">
                      {tech.trim()}
                    </span>
                  ))}
                  {project.techStack?.split(',').length > 3 && (
                     <span className="text-[10px] font-mono bg-gray-800 border border-gray-700 text-gray-400 px-2.5 py-1 rounded-md">
                     +{project.techStack.split(',').length - 3} more
                   </span>
                  )}
                </div>

                <h3 className="text-xl font-bold text-white mb-2 line-clamp-1 group-hover:text-emerald-400 transition-colors">
                  {project.name}
                </h3>
                
                <p className="text-sm text-gray-400 line-clamp-3 leading-relaxed">
                  {project.description}
                </p>
              </div>

              {/* Actions */}
              <div className="mt-6 pt-4 border-t border-[#30363d] flex justify-between items-center">
                <div className="flex gap-3">
                  {project.github && (
                    <a href={project.github} target="_blank" rel="noreferrer" title="GitHub" className="text-gray-400 hover:text-white transition">
                      <Github size={18} />
                    </a>
                  )}
                  {project.liveLink && (
                    <a href={project.liveLink} target="_blank" rel="noreferrer" title="Live Demo" className="text-gray-400 hover:text-emerald-400 transition">
                      <ExternalLink size={18} />
                    </a>
                  )}
                </div>

                <button
                  onClick={() => setSelectedProject(project)}
                  className="text-xs font-semibold text-emerald-400 bg-emerald-500/10 hover:bg-emerald-500/20 px-4 py-2 rounded-lg transition"
                >
                  View Details
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* ---------- MODAL ---------- */}
      <AnimatePresence>
        {selectedProject && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          >
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            />

            {/* Modal Content */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative bg-[#161b22] border border-[#30363d] rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col shadow-2xl"
            >
              {/* Modal Header/Image */}
              <div className="relative h-64 sm:h-72 w-full bg-[#0d1117] shrink-0">
                {selectedProject.image ? (
                  <img
                    src={selectedProject.image}
                    alt={selectedProject.name}
                    className="w-full h-full object-cover"
                    onError={(e) => (e.target.style.opacity = 0.3)}
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-gray-600">No Image</div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[#161b22] to-transparent" />
                
                <button
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-4 right-4 bg-black/50 hover:bg-red-500/80 text-white p-2 rounded-full backdrop-blur-md transition-all"
                >
                  <X size={20} />
                </button>

                <div className="absolute bottom-4 left-6 right-6">
                  <h3 className="text-2xl sm:text-3xl font-bold text-white mb-1">
                    {selectedProject.name}
                  </h3>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {selectedProject.techStack?.split(',').map((tech, i) => (
                      <span key={i} className="text-[10px] font-mono bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 px-2 py-0.5 rounded">
                        {tech.trim()}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Modal Body (Scrollable) */}
              <div className="p-6 overflow-y-auto custom-scrollbar space-y-6">
                
                {/* Description */}
                <div>
                  <h4 className="text-sm font-semibold text-emerald-400 uppercase tracking-wider mb-2">Overview</h4>
                  <p className="text-sm text-gray-300 leading-relaxed">
                    {selectedProject.description}
                  </p>
                </div>

                {/* Challenges */}
                {selectedProject.challenges && (
                  <div className="bg-[#0d1117] p-4 rounded-xl border border-[#30363d]">
                    <h4 className="text-sm font-semibold text-rose-400 flex items-center gap-2 mb-2">
                      <AlertCircle size={16} /> Technical Challenges
                    </h4>
                    <p className="text-sm text-gray-400 leading-relaxed">
                      {selectedProject.challenges}
                    </p>
                  </div>
                )}

                {/* Improvements */}
                {selectedProject.improvements && (
                  <div className="bg-[#0d1117] p-4 rounded-xl border border-[#30363d]">
                    <h4 className="text-sm font-semibold text-sky-400 flex items-center gap-2 mb-2">
                      <Lightbulb size={16} /> Future Improvements
                    </h4>
                    <p className="text-sm text-gray-400 leading-relaxed">
                      {selectedProject.improvements}
                    </p>
                  </div>
                )}

                {/* Actions */}
                <div className="flex flex-wrap gap-4 pt-2">
                  {selectedProject.liveLink && (
                    <a
                      href={selectedProject.liveLink}
                      target="_blank"
                      rel="noreferrer"
                      className="flex-1 flex justify-center items-center gap-2 text-sm bg-emerald-600 hover:bg-emerald-500 text-white px-5 py-2.5 rounded-xl font-medium transition shadow-lg shadow-emerald-600/20"
                    >
                      <ExternalLink size={16} /> Live Demo
                    </a>
                  )}
                  {selectedProject.github && (
                    <a
                      href={selectedProject.github}
                      target="_blank"
                      rel="noreferrer"
                      className="flex-1 flex justify-center items-center gap-2 text-sm bg-[#21262d] hover:bg-[#30363d] border border-[#30363d] text-gray-200 px-5 py-2.5 rounded-xl font-medium transition"
                    >
                      <Github size={16} /> Source Code
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Portfolio;