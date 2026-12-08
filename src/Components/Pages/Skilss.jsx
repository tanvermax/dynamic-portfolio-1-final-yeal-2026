import React from "react";
import { GoDownload } from "react-icons/go";
import { motion } from "framer-motion";
import { Code2, GraduationCap, Download, Sparkles } from "lucide-react";
import useCollection from "../../hooks/useCollection";
import { iconMap } from "../../utils/iconMap";

const Skilss = () => {
  const { data: skills, loading: skillsLoading } = useCollection("/skills");
  const { data: education, loading: eduLoading } = useCollection("/education");
  const { data: skillMeta } = useCollection("/skills-meta"); 

  return (
    <div className="py-12 px-4 max-w-6xl mx-auto text-gray-300 space-y-20">
      
      {/* ================= SKILLS SECTION ================= */}
      <section>
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <span className="inline-flex items-center gap-2 text-emerald-400 text-xs font-mono uppercase tracking-widest bg-emerald-500/10 border border-emerald-500/20 px-3 py-1.5 rounded-full mb-4">
            <Code2 size={14} /> Expertise
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">
            Technical <span className="text-emerald-400">Stack & Competencies</span>
          </h2>
          <p className="text-gray-400 text-sm mt-3 max-w-2xl mx-auto">
            The tools, languages, and frameworks I use to build scalable and modern applications.
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-emerald-500 to-transparent mx-auto mt-6 rounded-full" />
        </motion.div>

        {skillsLoading ? (
          <div className="py-20 flex justify-center items-center text-emerald-400 font-mono text-sm">
            <span className="animate-pulse">Loading skills...</span>
          </div>
        ) : !skills?.length ? (
          <div className="text-center py-16 bg-[#161b22] border border-[#30363d] rounded-2xl">
             <p className="text-gray-500 text-sm">No skills added yet.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-5">
            {skills.map((skill, index) => (
              <motion.div
                key={skill._id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="group relative bg-[#161b22] border border-[#30363d] p-5 rounded-2xl flex flex-col items-center justify-center text-center hover:border-emerald-500/40 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_8px_30px_rgba(16,185,129,0.1)] cursor-default"
              >
                {/* Icon Glow Effect on Hover */}
                <div className="absolute inset-0 bg-gradient-to-b from-emerald-500/5 to-transparent opacity-0 group-hover:opacity-100 rounded-2xl transition-opacity duration-300 pointer-events-none" />
                
                <div className="text-4xl mb-3 transform group-hover:scale-110 transition-transform duration-300 drop-shadow-lg">
                  {iconMap[skill.icon] || <span className="text-emerald-400">?</span>}
                </div>
                <h4 className="text-sm font-bold text-white group-hover:text-emerald-400 transition-colors">
                  {skill.name}
                </h4>
                <p className="text-[10px] text-gray-500 font-mono mt-1 uppercase tracking-wider">
                  {skill.category}
                </p>
              </motion.div>
            ))}
          </div>
        )}
      </section>

      {/* ================= CV CALLOUT ================= */}
      {skillMeta?.cvLink && (
        <motion.section 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative overflow-hidden bg-[#161b22] border border-[#30363d] p-8 rounded-3xl flex flex-col md:flex-row items-center justify-between gap-6 hover:border-emerald-500/30 transition-colors duration-500"
        >
          {/* Background Glow */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
          
          <div className="relative z-10 flex items-center gap-4">
            <div className="w-12 h-12 bg-emerald-500/10 border border-emerald-500/20 rounded-xl flex items-center justify-center text-emerald-400">
              <Download size={24} />
            </div>
            <div>
              <h3 className="text-xl font-bold text-white">Curriculum Vitae (CV)</h3>
              <p className="text-xs text-gray-400 mt-1">Download my updated academic and professional CV.</p>
            </div>
          </div>
          <a
            href={skillMeta.cvLink}
            target="_blank"
            rel="noopener noreferrer"
            className="relative z-10 bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold px-6 py-3 rounded-xl flex items-center gap-2 transition-all shadow-lg shadow-emerald-600/20 hover:-translate-y-0.5"
          >
            <GoDownload size={18} /> Download PDF
          </a>
        </motion.section>
      )}

      {/* ================= EDUCATION SECTION ================= */}
      <section>
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="inline-flex items-center gap-2 text-sky-400 text-xs font-mono uppercase tracking-widest bg-sky-500/10 border border-sky-500/20 px-3 py-1.5 rounded-full mb-4">
            <GraduationCap size={14} /> Background
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">
            Education & <span className="text-sky-400">Academic Background</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-sky-500 to-transparent mx-auto mt-6 rounded-full" />
        </motion.div>

        {eduLoading ? (
          <div className="py-20 flex justify-center items-center text-sky-400 font-mono text-sm">
             <span className="animate-pulse">Loading education...</span>
          </div>
        ) : !education?.length ? (
          <div className="text-center py-16 bg-[#161b22] border border-[#30363d] rounded-2xl">
             <p className="text-gray-500 text-sm">No education added yet.</p>
          </div>
        ) : (
          <div className="relative border-l-2 border-[#30363d] ml-4 md:ml-6 space-y-8 pb-4">
            {education.map((edu, index) => (
              <motion.div
                key={edu._id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="relative pl-8 md:pl-10 group"
              >
                {/* Timeline Dot */}
                <div className="absolute left-[-9px] top-1.5 w-4 h-4 rounded-full bg-[#0d1117] border-2 border-sky-500 group-hover:bg-sky-500 transition-colors duration-300" />

                <div className="bg-[#161b22] border border-[#30363d] p-6 rounded-2xl group-hover:border-sky-500/40 transition-all duration-300 hover:shadow-[0_8px_30px_rgba(14,165,233,0.08)]">
                  <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-2 gap-2">
                    <h4 className="text-lg md:text-xl font-bold text-white group-hover:text-sky-400 transition-colors">
                      {edu.degree}
                    </h4>
                    <span className="text-xs text-sky-400 font-mono bg-sky-950/60 px-3 py-1 rounded-full border border-sky-800/40 whitespace-nowrap">
                      {edu.status}
                    </span>
                  </div>
                  <p className="text-sm text-gray-300 font-medium flex items-center gap-2">
                    {edu.institution}
                  </p>
                  {edu.detail && (
                    <p className="text-sm text-gray-400 mt-3 leading-relaxed pt-3 border-t border-[#30363d]/50">
                      {edu.detail}
                    </p>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default Skilss;