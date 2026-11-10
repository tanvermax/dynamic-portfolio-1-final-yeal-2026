import React from "react";
import { GoDownload } from "react-icons/go";
import useCollection from "../../hooks/useCollection";
import { iconMap } from "../../utils/iconMap";

const Skilss = () => {
  const { data: skills, loading: skillsLoading } = useCollection("/skills");
  const { data: education, loading: eduLoading } = useCollection("/education");
  const { data: skillMeta } = useCollection("/skills-meta"); // optional, CV link

  return (
    <div className="py-8 px-4 max-w-5xl mx-auto text-gray-300 space-y-12">
      {/* Skills */}
      <div>
        <h2 className="text-2xl md:text-3xl font-bold text-white text-center mb-8 border-b border-gray-800 pb-3">
          TECHNICAL STACK & COMPETENCIES
        </h2>

        {skillsLoading ? (
          <p className="text-center text-emerald-400 font-mono text-sm">Loading skills...</p>
        ) : !skills?.length ? (
          <p className="text-center text-gray-500 text-sm">No skills added yet.</p>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {skills.map((skill) => (
              <div
                key={skill._id}
                className="bg-gray-900 border border-gray-800 p-4 rounded-xl flex flex-col items-center justify-center text-center hover:border-emerald-500/50 transition duration-300"
              >
                <div className="text-3xl mb-2">
                  {iconMap[skill.icon] || <span className="text-emerald-400">?</span>}
                </div>
                <h4 className="text-sm font-semibold text-white">{skill.name}</h4>
                <p className="text-[11px] text-gray-500 font-mono mt-1">{skill.category}</p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* CV Callout (optional) */}
      {skillMeta?.cvLink && (
        <div className="bg-gray-900 border border-gray-800 p-6 rounded-xl flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <h3 className="text-lg font-bold text-white">Curriculum Vitae (CV)</h3>
            <p className="text-xs text-gray-400">Download my updated academic CV.</p>
          </div>
          <a
            href={skillMeta.cvLink}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold px-5 py-2.5 rounded-lg flex items-center gap-2 transition shrink-0"
          >
            <GoDownload size={16} /> Download CV (PDF)
          </a>
        </div>
      )}

      {/* Education */}
      <div>
        <h3 className="text-2xl font-bold text-white text-center mb-6">
          EDUCATION & ACADEMIC BACKGROUND
        </h3>

        {eduLoading ? (
          <p className="text-center text-emerald-400 font-mono text-sm">Loading education...</p>
        ) : !education?.length ? (
          <p className="text-center text-gray-500 text-sm">No education added yet.</p>
        ) : (
          <div className="space-y-4">
            {education.map((edu) => (
              <div
                key={edu._id}
                className="bg-gray-900 border border-gray-800 p-5 rounded-xl border-l-4 border-l-emerald-500"
              >
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-1">
                  <h4 className="text-lg font-bold text-white">{edu.degree}</h4>
                  <span className="text-xs text-emerald-400 font-mono bg-emerald-950/60 px-2.5 py-1 rounded border border-emerald-800/40 mt-1 md:mt-0">
                    {edu.status}
                  </span>
                </div>
                <p className="text-sm text-gray-300 font-medium">{edu.institution}</p>
                {edu.detail && <p className="text-xs text-gray-400 mt-2">{edu.detail}</p>}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Skilss;