// import React from "react";
// import { Printer, Mail, MapPin, Link as LinkIcon } from "lucide-react";
// import useCollection from "../../hooks/useCollection";
// import { iconMap } from "../../utils/iconMap";

// const Resume = () => {
//   const { data: hero } = useCollection("/hero");
//   const { data: about } = useCollection("/about");
//   const { data: contact } = useCollection("/contact");
//   const { data: skills } = useCollection("/skills");
//   const { data: education } = useCollection("/education");
//   const { data: experience } = useCollection("/experience");
//   const { data: projects } = useCollection("/projects");

//   const handlePrint = () => {
//     window.print();
//   };

//   // Skills-কে ক্যাটাগরি অনুযায়ী গ্রুপ করা
//   const groupedSkills = skills?.reduce((acc, skill) => {
//     const cat = skill.category || "Other";
//     if (!acc[cat]) acc[cat] = [];
//     acc[cat].push(skill.name);
//     return acc;
//   }, {});

//   return (
//     <div className="min-h-screen bg-gray-100 print:bg-white py-10 px-4 flex flex-col items-center">
      
//       {/* Print Button (Will not be printed) */}
//       <div className="w-full max-w-4xl flex justify-end mb-4 print:hidden">
//         <button
//           onClick={handlePrint}
//           className="bg-emerald-600 hover:bg-emerald-500 text-white font-semibold px-6 py-2.5 rounded-lg flex items-center gap-2 shadow-lg transition"
//         >
//           <Printer size={18} /> Download PDF / Print
//         </button>
//       </div>

//       {/* Resume Body (Print Area) */}
//       <div className="w-full max-w-4xl bg-white text-gray-800 p-10 shadow-xl print:shadow-none rounded-md print:rounded-none">
        
//         {/* Header */}
//         <div className="border-b-2 border-gray-800 pb-6 mb-6 text-center">
//           <h1 className="text-4xl font-bold uppercase tracking-wide text-gray-900">
//             {hero?.name || "Your Name"}
//           </h1>
//           <p className="text-lg text-emerald-600 font-semibold mt-1">
//             {hero?.title || "Your Profession"}
//           </p>
          
//           <div className="flex flex-wrap justify-center gap-4 text-sm text-gray-600 mt-3">
//             {contact?.email && (
//               <span className="flex items-center gap-1">
//                 <Mail size={14} /> {contact.email}
//               </span>
//             )}
//             {contact?.location && (
//               <span className="flex items-center gap-1">
//                 <MapPin size={14} /> {contact.location}
//               </span>
//             )}
//             {contact?.github && (
//               <a href={contact.github} className="flex items-center gap-1 text-emerald-600 hover:underline">
//                 <LinkIcon size={14} /> GitHub
//               </a>
//             )}
//             {contact?.linkedin && (
//               <a href={contact.linkedin} className="flex items-center gap-1 text-emerald-600 hover:underline">
//                 <LinkIcon size={14} /> LinkedIn
//               </a>
//             )}
//           </div>
//         </div>

//         {/* Profile Summary */}
//         {about?.bio1 && (
//           <div className="mb-6">
//             <h2 className="text-lg font-bold text-gray-900 uppercase border-b border-gray-300 pb-1 mb-3">
//               Profile Summary
//             </h2>
//             <p className="text-sm text-justify leading-relaxed text-gray-700">
//               {about.bio1}
//             </p>
//           </div>
//         )}

//         <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
//           {/* Left Column (Contact, Skills, Education) */}
//           <div className="md:col-span-1 space-y-6">
            
//             {/* Technical Skills */}
//             {groupedSkills && Object.keys(groupedSkills).length > 0 && (
//               <div>
//                 <h2 className="text-lg font-bold text-gray-900 uppercase border-b border-gray-300 pb-1 mb-3">
//                   Technical Skills
//                 </h2>
//                 <div className="space-y-3">
//                   {Object.entries(groupedSkills).map(([category, list]) => (
//                     <div key={category}>
//                       <h3 className="text-xs font-bold text-emerald-700 uppercase">{category}</h3>
//                       <p className="text-xs text-gray-700 leading-relaxed">
//                         {list.join(", ")}
//                       </p>
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             )}

//             {/* Education */}
//             {education && education.length > 0 && (
//               <div>
//                 <h2 className="text-lg font-bold text-gray-900 uppercase border-b border-gray-300 pb-1 mb-3">
//                   Education
//                 </h2>
//                 <div className="space-y-4">
//                   {education.map((edu) => (
//                     <div key={edu._id}>
//                       <h3 className="text-sm font-bold text-gray-900">{edu.degree}</h3>
//                       <p className="text-xs text-gray-600">{edu.institution}</p>
//                       <p className="text-[11px] text-gray-500 italic">{edu.status}</p>
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             )}
//           </div>

//           {/* Right Column (Experience, Projects) */}
//           <div className="md:col-span-2 space-y-6">
            
//             {/* Experience */}
//             {experience && experience.length > 0 && (
//               <div>
//                 <h2 className="text-lg font-bold text-gray-900 uppercase border-b border-gray-300 pb-1 mb-3">
//                   Work Experience
//                 </h2>
//                 <div className="space-y-4">
//                   {experience.map((exp) => (
//                     <div key={exp._id}>
//                       <div className="flex justify-between items-baseline">
//                         <h3 className="text-sm font-bold text-gray-900">{exp.title}</h3>
//                         <span className="text-xs text-emerald-600 font-semibold">{exp.duration}</span>
//                       </div>
//                       <p className="text-xs text-gray-600 font-medium mb-1">{exp.company}</p>
//                       <ul className="list-disc pl-4 text-xs text-gray-700 space-y-1">
//                         {exp.bullets?.map((bullet, idx) => (
//                           <li key={idx}>{bullet}</li>
//                         ))}
//                       </ul>
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             )}

//             {/* Projects */}
//             {projects && projects.length > 0 && (
//               <div>
//                 <h2 className="text-lg font-bold text-gray-900 uppercase border-b border-gray-300 pb-1 mb-3">
//                   Key Projects
//                 </h2>
//                 <div className="space-y-4">
//                   {projects.slice(0, 3).map((proj) => (
//                     <div key={proj._id}>
//                       <h3 className="text-sm font-bold text-gray-900">{proj.name}</h3>
//                       <p className="text-xs text-emerald-600 mb-1">{proj.techStack}</p>
//                       <p className="text-xs text-gray-700 text-justify">{proj.description}</p>
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             )}

//           </div>
//         </div>
//       </div>
      
//       {/* Print Styles Injection */}
//       <style>{`
//         @media print {
//           body { background: white; -webkit-print-color-adjust: exact; }
//           .print\\:hidden { display: none !important; }
//           @page { margin: 1cm; }
//         }
//       `}</style>
//     </div>
//   );
// };

// export default Resume;

import { Link } from 'react-router';

export default function Resume() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <h1 className="text-4xl font-bold">Welcome to Resume</h1>
      <div className="mt-8 flex gap-4">
        <Link to="/" className="text-blue-500 hover:underline hover:text-blue-600 transition-colors">
          Back to Home
        </Link>
      </div>
    </div>
  );
}