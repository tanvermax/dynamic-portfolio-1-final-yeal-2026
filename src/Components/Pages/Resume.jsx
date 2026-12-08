import React from "react";
import useCollection from "../../hooks/useCollection";
import { Printer, Mail, MapPin, Linkedin, Github, Phone } from "lucide-react";

const Resume = () => {
  const { data: hero } = useCollection("/hero");
  const { data: about } = useCollection("/about");
  const { data: contact } = useCollection("/contact");
  const { data: skills } = useCollection("/skills");
  const { data: education } = useCollection("/education");
  const { data: experience } = useCollection("/experience");
  const { data: projects } = useCollection("/projects");

  const handlePrint = () => {
    window.print();
  };

  const groupedSkills = skills?.reduce((acc, skill) => {
    const cat = skill.category || "Other";
    if (!acc[cat]) acc[cat] = [];
    acc[cat].push(skill.name);
    return acc;
  }, {});

  const phone = contact?.phone || "+8801701866120";

  return (
    <div className="min-h-screen bg-[#0d1117] text-gray-300 py-8 px-4 flex flex-col items-center print:bg-white print:p-0 print:m-0 print:block">
      
      {/* === প্রিন্ট বাটন (প্রিন্টের সময় হাইড থাকবে) === */}
      <div className="w-full max-w-[210mm] flex justify-between items-center mb-6 print:hidden">
        <div>
          <h1 className="text-2xl font-bold text-white">Resume Preview</h1>
          <p className="text-xs text-gray-400 font-mono mt-1">ATS-Friendly Single Page CV</p>
        </div>
        <button
          onClick={handlePrint}
          className="bg-emerald-600 hover:bg-emerald-500 text-white font-semibold px-6 py-2.5 rounded-lg flex items-center gap-2 shadow-lg transition"
        >
          <Printer size={18} /> Download PDF
        </button>
      </div>

      {/* === CV BODY (প্রিন্ট এরিয়া) === */}
      <div 
        id="print-area"
        className="w-full max-w-[210mm] bg-white text-gray-900 p-10 shadow-2xl print:shadow-none print:w-full print:max-w-none print:p-0"
        style={{ minHeight: "297mm" }}
      >
        {/* Header */}
        <div className="text-center border-b-2 border-gray-800 pb-4 mb-5">
          <h1 className="text-3xl font-serif font-bold uppercase tracking-wide text-gray-900">
            {hero?.name || "SHAFAYET HOSSAIN TANVEER"}
          </h1>
          <p className="text-sm font-serif italic text-gray-700 mt-1">
            {hero?.title || "Prospective MS Student in Computer Science | Software Engineering & AI"}
          </p>
          
          <div className="flex flex-wrap justify-center items-center gap-x-4 gap-y-2 text-xs text-gray-700 mt-3 font-serif">
            {contact?.location && <span className="flex items-center gap-1"><MapPin size={12} /> {contact.location}</span>}
            {contact?.email && <span className="flex items-center gap-1"><Mail size={12} /> {contact.email}</span>}
            <span className="flex items-center gap-1"><Phone size={12} /> {phone}</span>
            {contact?.linkedin && <a href={contact.linkedin} className="flex items-center gap-1 hover:text-blue-600"><Linkedin size={12} /> LinkedIn</a>}
            {contact?.github && <a href={contact.github} className="flex items-center gap-1 hover:text-blue-600"><Github size={12} /> GitHub</a>}
          </div>
        </div>

        {/* Professional Summary */}
        <div className="mb-5">
          <h2 className="text-sm font-bold font-serif uppercase border-b border-gray-400 pb-1 mb-2 text-gray-900 tracking-wider">
            Professional Summary
          </h2>
          <p className="text-[11.5px] text-justify leading-relaxed text-gray-800 font-serif">
            {about?.bio1 || "Computer Science and Engineering graduate with hands-on experience independently designing, building, and deploying full-stack web applications..."}
          </p>
        </div>

        {/* Education */}
        <div className="mb-5">
          <h2 className="text-sm font-bold font-serif uppercase border-b border-gray-400 pb-1 mb-2 text-gray-900 tracking-wider">
            Education
          </h2>
          {education && education.length > 0 ? (
            <div className="space-y-3">
              {education.map((edu) => (
                <div key={edu._id}>
                  <div className="flex justify-between items-baseline">
                    <h3 className="text-[13px] font-bold text-gray-900 font-serif">{edu.degree}</h3>
                    <span className="text-[11px] font-semibold text-gray-700 font-serif">{edu.status}</span>
                  </div>
                  <p className="text-[12px] text-gray-800 font-serif">{edu.institution}</p>
                  {edu.detail && <p className="text-[11px] text-gray-600 italic font-serif">{edu.detail}</p>}
                </div>
              ))}
            </div>
          ) : (
             <p className="text-xs text-gray-500 italic">No education data found.</p>
          )}
        </div>

        {/* Technical Skills (Table) */}
        <div className="mb-5">
          <h2 className="text-sm font-bold font-serif uppercase border-b border-gray-400 pb-1 mb-2 text-gray-900 tracking-wider">
            Technical Skills
          </h2>
          <table className="w-full text-[12px] font-serif text-gray-800 border-collapse">
            <tbody>
              {groupedSkills && Object.keys(groupedSkills).length > 0 ? (
                Object.entries(groupedSkills).map(([category, list], index) => (
                  <tr key={category} className={index % 2 === 0 ? "bg-gray-50 print:bg-transparent" : ""}>
                    <td className="py-1.5 px-2 font-bold w-1/4 border border-gray-300">{category}</td>
                    <td className="py-1.5 px-2 border border-gray-300">{list.join(", ")}</td>
                  </tr>
                ))
              ) : (
                <tr>
                   <td className="py-1.5 px-2 font-bold border border-gray-300">Languages</td>
                   <td className="py-1.5 px-2 border border-gray-300">JavaScript, TypeScript, SQL, PHP</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Work Experience */}
        <div className="mb-5">
          <h2 className="text-sm font-bold font-serif uppercase border-b border-gray-400 pb-1 mb-2 text-gray-900 tracking-wider">
            Professional Experience
          </h2>
          {experience && experience.length > 0 ? (
            <div className="space-y-3">
              {experience.map((exp) => (
                <div key={exp._id}>
                  <div className="flex justify-between items-baseline">
                    <h3 className="text-[13px] font-bold text-gray-900 font-serif">{exp.title}</h3>
                    <span className="text-[11px] font-semibold text-gray-700 font-serif">{exp.duration}</span>
                  </div>
                  <p className="text-[12px] font-semibold text-gray-800 font-serif mb-1">{exp.company}</p>
                  <ul className="list-disc pl-5 text-[11.5px] text-gray-800 space-y-0.5 font-serif">
                    {exp.bullets?.map((bullet, idx) => (
                      <li key={idx}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          ) : (
             <div>
               <div className="flex justify-between items-baseline">
                    <h3 className="text-[13px] font-bold text-gray-900 font-serif">Software Developer</h3>
                    <span className="text-[11px] font-semibold text-gray-700 font-serif">Aug 2026 – Present</span>
                  </div>
                  <p className="text-[12px] font-semibold text-gray-800 font-serif mb-1">TEKNOGREEN CANADA</p>
                  <ul className="list-disc pl-5 text-[11.5px] text-gray-800 space-y-0.5 font-serif">
                    <li>Developed and maintained web applications using modern frameworks.</li>
                  </ul>
            </div>
          )}
        </div>

        {/* Academic & Technical Projects */}
        <div className="mb-2">
          <h2 className="text-sm font-bold font-serif uppercase border-b border-gray-400 pb-1 mb-2 text-gray-900 tracking-wider">
            Academic & Technical Projects
          </h2>
          {projects && projects.length > 0 ? (
            <div className="space-y-4">
              {projects.slice(0, 3).map((proj) => (
                <div key={proj._id}>
                  <div className="flex justify-between items-baseline">
                    <h3 className="text-[13px] font-bold text-gray-900 font-serif">{proj.name}</h3>
                  </div>
                  <p className="text-[11px] text-blue-700 font-semibold font-serif mb-0.5">
                    <span className="text-gray-800">Tech:</span> {proj.techStack}
                  </p>
                  <p className="text-[11.5px] text-gray-800 text-justify font-serif mb-1">
                    {proj.description}
                  </p>
                  <ul className="list-disc pl-5 text-[11.5px] text-gray-800 space-y-0.5 font-serif">
                    {proj.challenges && <li>Challenges: {proj.challenges}</li>}
                    {proj.improvements && <li>Improvements: {proj.improvements}</li>}
                    {proj.github && <li>GitHub: <a href={proj.github} className="text-blue-600 underline">{proj.github}</a></li>}
                  </ul>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-xs text-gray-500 italic">No projects data found.</p>
          )}
        </div>
      </div>

      {/* === গ্লোবাল প্রিন্ট CSS === */}
      <style>{`
        @media print {
          /* ১. পুরো পেজের সবকিছু লুকিয়ে ফেলুন */
          body * {
            visibility: hidden;
          }
          
          /* ২. শুধুমাত্র CV এরিয়াটিকে দৃশ্যমান করুন */
          #print-area, #print-area * {
            visibility: visible;
          }
          
          /* ৩. CV এরিয়াটিকে পেজের একদম উপরে বসান, যাতে সাইডবার বা স্পেস না থাকে */
          #print-area {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
            margin: 0;
            padding: 0;
          }

          /* ৪. ব্যাকগ্রাউন্ড সাদা করুন */
          body {
            background: #ffffff !important;
            -webkit-print-color-adjust: exact;
            print-color-adjust: exact;
          }

          /* ৫. A4 সাইজ এবং মার্জিন সেট করুন */
          @page { 
            size: A4; 
            margin: 10mm; 
          }
        }
      `}</style>
    </div>
  );
};

export default Resume;