import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import useCollection from "../../hooks/useCollection";

const Portfolio = () => {
  const { data: projects, loading, error } = useCollection("/projects");
  const [selectedProject, setSelectedProject] = useState(null);
  const navigate = useNavigate();

  // ---------- LOADING ----------
  if (loading) {
    return (
      <div className="py-8 px-4 max-w-6xl mx-auto text-emerald-400 font-mono text-sm">
        Loading projects...
      </div>
    );
  }

  // ---------- ERROR ----------
  if (error) {
    return (
      <div className="py-8 px-4 max-w-6xl mx-auto text-red-400 text-sm">
        Error: {error}
      </div>
    );
  }

  // ---------- EMPTY ----------
  if (!projects || projects.length === 0) {
    return (
      <div className="py-8 px-4 max-w-6xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-bold text-center text-white mb-8 border-b border-gray-800 pb-3">
          SELECTED TECHNICAL PROJECTS
        </h2>
        <div className="text-center py-12 bg-gray-900/40 border border-gray-800 rounded-xl">
          <p className="text-gray-400 text-sm mb-4">
            No projects added yet.
          </p>
          <button
            onClick={() => navigate("/admin/projects")}
            className="text-xs bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2 rounded-md font-medium transition"
          >
            Add Projects via Admin Panel
          </button>
        </div>
      </div>
    );
  }

  // ---------- MAIN ----------
  return (
    <div className="py-8 px-4 max-w-6xl mx-auto">
      <h2 className="text-2xl md:text-3xl font-bold text-center text-white mb-8 border-b border-gray-800 pb-3">
        SELECTED TECHNICAL PROJECTS
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {projects.map((project) => (
          <div
            key={project._id}
            className="bg-gray-900 border border-gray-800 rounded-xl p-4 flex flex-col justify-between hover:border-emerald-500/50 transition duration-300"
          >
            <div>
              {project.image ? (
                <img
                  src={project.image}
                  alt={project.name}
                  className="rounded-lg w-full h-44 object-cover mb-4 bg-gray-800"
                  onError={(e) => {
                    e.target.style.opacity = 0.3;
                  }}
                />
              ) : (
                <div className="rounded-lg w-full h-44 mb-4 bg-gray-800 flex items-center justify-center text-gray-600 text-xs">
                  No image
                </div>
              )}

              <h3 className="text-lg font-bold text-white mb-2 line-clamp-2">
                {project.name}
              </h3>
              {project.techStack && (
                <p className="text-xs text-emerald-400 font-mono mb-3 line-clamp-2">
                  {project.techStack}
                </p>
              )}
              {project.description && (
                <p className="text-xs text-gray-400 line-clamp-3">
                  {project.description}
                </p>
              )}
            </div>

            <div className="mt-4 pt-3 border-t border-gray-800 flex justify-between items-center">
              {project.github ? (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs text-emerald-400 hover:underline font-semibold"
                >
                  GitHub Codebase →
                </a>
              ) : (
                <span className="text-xs text-gray-600">No repo</span>
              )}

              <button
                onClick={() => setSelectedProject(project)}
                className="text-xs bg-gray-800 hover:bg-gray-700 text-gray-200 px-3 py-1.5 rounded-md transition"
              >
                Details
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* ---------- MODAL ---------- */}
      {selectedProject && (
        <div
          className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedProject(null);
          }}
        >
          <div className="bg-gray-900 border border-gray-700 p-6 rounded-xl max-w-lg w-full space-y-4 text-gray-300 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-start gap-3">
              <h3 className="text-xl font-bold text-white">
                {selectedProject.name}
              </h3>
              <button
                onClick={() => setSelectedProject(null)}
                className="text-gray-400 hover:text-white text-2xl leading-none"
              >
                ×
              </button>
            </div>

            {selectedProject.image && (
              <img
                src={selectedProject.image}
                alt={selectedProject.name}
                className="rounded-lg w-full h-48 object-cover bg-gray-800"
                onError={(e) => (e.target.style.opacity = 0.3)}
              />
            )}

            {selectedProject.techStack && (
              <p className="text-xs text-emerald-400 font-mono">
                <strong>Stack:</strong> {selectedProject.techStack}
              </p>
            )}

            {selectedProject.description && (
              <p className="text-sm">{selectedProject.description}</p>
            )}

            {selectedProject.challenges && (
              <p className="text-xs text-gray-400">
                <strong className="text-gray-200">
                  Technical Challenges:
                </strong>{" "}
                {selectedProject.challenges}
              </p>
            )}

            {selectedProject.improvements && (
              <p className="text-xs text-gray-400">
                <strong className="text-gray-200">
                  Future Improvements:
                </strong>{" "}
                {selectedProject.improvements}
              </p>
            )}

            <div className="flex flex-wrap gap-3 pt-2">
              {selectedProject.liveLink && (
                <a
                  href={selectedProject.liveLink}
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2 rounded-md font-medium transition"
                >
                  Live Demo →
                </a>
              )}
              {selectedProject.github && (
                <a
                  href={selectedProject.github}
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs border border-gray-600 hover:border-gray-400 text-gray-200 px-4 py-2 rounded-md font-medium transition"
                >
                  GitHub Code
                </a>
              )}
            </div>

            <button
              onClick={() => setSelectedProject(null)}
              className="mt-2 w-full bg-gray-800 hover:bg-gray-700 text-gray-300 py-2 rounded-md text-xs transition"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Portfolio;