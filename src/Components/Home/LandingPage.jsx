// import React from "react";
// import { Link } from "react-router-dom";
// import { motion } from "framer-motion";
// import {
//   FileText,
//   Sparkles,
//   Link2,
//   LayoutDashboard,
//   Download,
//   ShieldCheck,
//   Zap,
//   GraduationCap,
//   ArrowRight,
//   CheckCircle2,
//   Globe,
//   Palette,
//   Users,
// } from "lucide-react";

// /* ---------------- Animation Variants ---------------- */
// const fadeUp = {
//   hidden: { opacity: 0, y: 30 },
//   visible: (i = 0) => ({
//     opacity: 1,
//     y: 0,
//     transition: { duration: 0.6, delay: i * 0.1, ease: "easeOut" },
//   }),
// };

// const stagger = {
//   hidden: {},
//   visible: { transition: { staggerChildren: 0.12 } },
// };

// /* ---------------- Data ---------------- */
// const features = [
//   {
//     icon: FileText,
//     title: "Smart CV Builder",
//     desc: "Guided forms that turn your raw info into a clean, ATS-friendly resume — no design skills needed.",
//     color: "text-emerald-400",
//     bg: "bg-emerald-500/10",
//     border: "border-emerald-500/30",
//   },
//   {
//     icon: Globe,
//     title: "Instant Portfolio Link",
//     desc: "Get your own link like site.com/u/yourname. Share it with recruiters in one click.",
//     color: "text-sky-400",
//     bg: "bg-sky-500/10",
//     border: "border-sky-500/30",
//   },
//   {
//     icon: LayoutDashboard,
//     title: "Personal Admin Panel",
//     desc: "Edit every section — skills, projects, education — from a simple dashboard built for you.",
//     color: "text-violet-400",
//     bg: "bg-violet-500/10",
//     border: "border-violet-500/30",
//   },
//   {
//     icon: Download,
//     title: "One-Click PDF Export",
//     desc: "Export your CV as a polished PDF anytime. Update once, download fresh forever.",
//     color: "text-amber-400",
//     bg: "bg-amber-500/10",
//     border: "border-amber-500/30",
//   },
//   {
//     icon: Sparkles,
//     title: "Guided Content Help",
//     desc: "Don't know what to write? Get examples and prompts for every field — built for freshers.",
//     color: "text-rose-400",
//     bg: "bg-rose-500/10",
//     border: "border-rose-500/30",
//   },
//   {
//     icon: ShieldCheck,
//     title: "Private & Secure",
//     desc: "Your data stays yours. Only you can edit it — visitors just see the polished result.",
//     color: "text-cyan-400",
//     bg: "bg-cyan-500/10",
//     border: "border-cyan-500/30",
//   },
// ];

// const steps = [
//   {
//     num: "01",
//     title: "Sign Up Free",
//     desc: "Create your account in under a minute. No credit card, no hidden fees.",
//     icon: Users,
//   },
//   {
//     num: "02",
//     title: "Fill Guided Forms",
//     desc: "Add your skills, projects and education with helpful examples at every step.",
//     icon: FileText,
//   },
//   {
//     num: "03",
//     title: "Get Your Link",
//     desc: "Instantly receive a personal URL — site.com/u/yourname — ready to share.",
//     icon: Link2,
//   },
//   {
//     num: "04",
//     title: "Download & Apply",
//     desc: "Export your CV as PDF and paste your portfolio link into job applications.",
//     icon: Zap,
//   },
// ];

// const stats = [
//   { value: "1 min", label: "To get started" },
//   { value: "100%", label: "Free forever" },
//   { value: "ATS", label: "Friendly CVs" },
//   { value: "1 Click", label: "PDF export" },
// ];

// const faqs = [
//   {
//     q: "Is it really free?",
//     a: "Yes — creating your portfolio, generating your CV, and getting your personal link are all free. No credit card required.",
//   },
//   {
//     q: "I've never made a CV before. Can I still use it?",
//     a: "Absolutely. Every field has guided prompts and examples written specifically for university freshers with little or no experience.",
//   },
//   {
//     q: "Will my CV pass ATS screening?",
//     a: "Our templates are built with clean, ATS-friendly formatting so your CV can be parsed correctly by recruitment software.",
//   },
//   {
//     q: "Can I edit my portfolio later?",
//     a: "Yes — your personal admin panel lets you update every section anytime. Changes reflect instantly on your public link.",
//   },
// ];

// /* ---------------- Component ---------------- */
// const LandingPage = () => {
//   return (
//     <div className="bg-[#0d1117] text-gray-300 overflow-x-hidden">
//       {/* ================= NAVBAR ================= */}
//       <nav className="sticky top-0 z-50 backdrop-blur-md bg-[#0d1117]/80 border-b border-[#30363d]">
//         <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
//           <Link to="/" className="flex items-center gap-2">
//             <div className="w-8 h-8 rounded-lg bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center">
//               <Sparkles size={16} className="text-emerald-400" />
//             </div>
//             <span className="font-bold text-white text-lg">PortfolioKit</span>
//           </Link>
//           <div className="hidden md:flex items-center gap-6 text-sm">
//             <a href="#features" className="hover:text-emerald-400 transition">Features</a>
//             <a href="#how" className="hover:text-emerald-400 transition">How it Works</a>
//             <a href="#faq" className="hover:text-emerald-400 transition">FAQ</a>
//           </div>
//           <div className="flex items-center gap-3">
//             <Link
//               to="/login"
//               className="text-sm text-gray-300 hover:text-white transition hidden sm:block"
//             >
//               Login
//             </Link>
//             <Link
//               to="/register"
//               className="text-sm bg-emerald-600 hover:bg-emerald-500 text-white font-semibold px-4 py-2 rounded-lg transition shadow-lg shadow-emerald-600/20"
//             >
//               Get Started
//             </Link>
//           </div>
//         </div>
//       </nav>

//       {/* ================= HERO ================= */}
//       <section className="relative max-w-6xl mx-auto px-4 pt-20 pb-24 text-center">
//         {/* Background glow */}
//         <div className="absolute inset-0 -z-10 overflow-hidden">
//           <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-emerald-500/10 rounded-full blur-3xl" />
//           <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-sky-500/10 rounded-full blur-3xl" />
//         </div>

//         <motion.div variants={stagger} initial="hidden" animate="visible">
//           <motion.div variants={fadeUp} custom={0}>
//             <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 px-4 py-1.5 rounded-full">
//               <GraduationCap size={14} /> Built for University Freshers
//             </span>
//           </motion.div>

//           <motion.h1
//             variants={fadeUp}
//             custom={1}
//             className="text-4xl md:text-6xl font-extrabold text-white mt-6 leading-tight"
//           >
//             Your First Professional <br />
//             <span className="bg-gradient-to-r from-emerald-400 via-emerald-300 to-sky-400 bg-clip-text text-transparent">
//               Portfolio & CV
//             </span>
//           </motion.h1>

//           <motion.p
//             variants={fadeUp}
//             custom={2}
//             className="text-gray-400 text-base md:text-lg max-w-2xl mx-auto mt-6 leading-relaxed"
//           >
//             No design skills? No problem. Build a stunning portfolio, generate a
//             clean CV, and get your own shareable link — all in minutes, completely free.
//           </motion.p>

//           <motion.div
//             variants={fadeUp}
//             custom={3}
//             className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
//           >
//             <Link
//               to="/register"
//               className="group flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold px-8 py-3.5 rounded-xl transition shadow-xl shadow-emerald-600/30"
//             >
//               Create My Portfolio
//               <ArrowRight size={18} className="group-hover:translate-x-1 transition" />
//             </Link>
//             <a
//               href="#how"
//               className="flex items-center gap-2 border border-[#30363d] hover:border-emerald-500/50 text-gray-300 hover:text-white px-8 py-3.5 rounded-xl transition"
//             >
//               See How It Works
//             </a>
//           </motion.div>

//           <motion.p variants={fadeUp} custom={4} className="text-xs text-gray-500 mt-6">
//             ✓ Free forever · ✓ No credit card · ✓ Ready in 1 minute
//           </motion.p>
//         </motion.div>

//         {/* Hero Preview Mock */}
//         <motion.div
//           initial={{ opacity: 0, y: 40 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.8, delay: 0.5 }}
//           className="mt-16 max-w-4xl mx-auto"
//         >
//           <div className="bg-[#161b22] border border-[#30363d] rounded-2xl p-2 shadow-2xl">
//             <div className="flex items-center gap-1.5 px-3 py-2">
//               <span className="w-2.5 h-2.5 rounded-full bg-red-500/70" />
//               <span className="w-2.5 h-2.5 rounded-full bg-amber-500/70" />
//               <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/70" />
//               <span className="ml-3 text-[10px] text-gray-500 font-mono">
//                 site.com/u/yourname
//               </span>
//             </div>
//             <div className="bg-[#0d1117] rounded-lg p-6 md:p-10 grid md:grid-cols-2 gap-6 items-center">
//               <div className="space-y-3 text-left">
//                 <p className="text-emerald-400 text-xs font-mono uppercase tracking-widest">
//                   Hello, I'm
//                 </p>
//                 <h3 className="text-2xl md:text-3xl font-bold text-white">
//                   Your Name
//                 </h3>
//                 <p className="text-gray-400 text-sm">
//                   Computer Science Graduate · Full-Stack Developer
//                 </p>
//                 <div className="flex flex-wrap gap-2 pt-2">
//                   {["React", "Node.js", "MongoDB", "Tailwind"].map((s) => (
//                     <span
//                       key={s}
//                       className="text-[10px] font-mono bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 px-2 py-1 rounded"
//                     >
//                       {s}
//                     </span>
//                   ))}
//                 </div>
//               </div>
//               <div className="grid grid-cols-2 gap-3">
//                 {["Projects", "Skills", "Education", "Experience"].map((t) => (
//                   <div
//                     key={t}
//                     className="bg-[#161b22] border border-[#30363d] rounded-lg p-3"
//                   >
//                     <div className="text-[10px] text-gray-500 font-mono uppercase">
//                       {t}
//                     </div>
//                     <div className="text-emerald-400 text-lg font-bold mt-1">✓</div>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           </div>
//         </motion.div>
//       </section>

//       {/* ================= STATS ================= */}
//       <section className="border-y border-[#30363d] bg-[#161b22]/50">
//         <div className="max-w-6xl mx-auto px-4 py-10 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
//           {stats.map((s, i) => (
//             <motion.div
//               key={s.label}
//               initial={{ opacity: 0, y: 20 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               viewport={{ once: true }}
//               transition={{ delay: i * 0.1 }}
//             >
//               <div className="text-2xl md:text-3xl font-bold text-emerald-400">
//                 {s.value}
//               </div>
//               <div className="text-xs text-gray-400 mt-1 font-mono uppercase tracking-wider">
//                 {s.label}
//               </div>
//             </motion.div>
//           ))}
//         </div>
//       </section>

//       {/* ================= FEATURES ================= */}
//       <section id="features" className="max-w-6xl mx-auto px-4 py-24">
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           className="text-center mb-14"
//         >
//           <span className="text-emerald-400 text-xs font-mono uppercase tracking-widest">
//             Everything You Need
//           </span>
//           <h2 className="text-3xl md:text-4xl font-bold text-white mt-2">
//             Powerful Features, Zero Complexity
//           </h2>
//           <p className="text-gray-400 mt-3 max-w-2xl mx-auto">
//             Built specifically for freshers who want a professional presence without
//             the learning curve.
//           </p>
//         </motion.div>

//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//           {features.map((f, i) => {
//             const Icon = f.icon;
//             return (
//               <motion.div
//                 key={f.title}
//                 initial={{ opacity: 0, y: 30 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 viewport={{ once: true }}
//                 transition={{ delay: i * 0.08 }}
//                 className={`group bg-[#161b22] border ${f.border} rounded-2xl p-6 hover:-translate-y-1 transition duration-300`}
//               >
//                 <div
//                   className={`w-12 h-12 rounded-xl ${f.bg} ${f.border} border flex items-center justify-center mb-4 group-hover:scale-110 transition`}
//                 >
//                   <Icon size={22} className={f.color} />
//                 </div>
//                 <h3 className="text-lg font-bold text-white mb-2">{f.title}</h3>
//                 <p className="text-sm text-gray-400 leading-relaxed">{f.desc}</p>
//               </motion.div>
//             );
//           })}
//         </div>
//       </section>

//       {/* ================= HOW IT WORKS ================= */}
//       <section id="how" className="bg-[#161b22]/40 border-y border-[#30363d]">
//         <div className="max-w-6xl mx-auto px-4 py-24">
//           <motion.div
//             initial={{ opacity: 0, y: 20 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true }}
//             className="text-center mb-14"
//           >
//             <span className="text-emerald-400 text-xs font-mono uppercase tracking-widest">
//               Simple Process
//             </span>
//             <h2 className="text-3xl md:text-4xl font-bold text-white mt-2">
//               From Zero to Hired in 4 Steps
//             </h2>
//           </motion.div>

//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
//             {steps.map((s, i) => {
//               const Icon = s.icon;
//               return (
//                 <motion.div
//                   key={s.num}
//                   initial={{ opacity: 0, y: 30 }}
//                   whileInView={{ opacity: 1, y: 0 }}
//                   viewport={{ once: true }}
//                   transition={{ delay: i * 0.12 }}
//                   className="relative bg-[#0d1117] border border-[#30363d] rounded-2xl p-6"
//                 >
//                   <div className="text-4xl font-bold text-emerald-500/20 absolute top-4 right-5">
//                     {s.num}
//                   </div>
//                   <div className="w-11 h-11 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center mb-4">
//                     <Icon size={20} className="text-emerald-400" />
//                   </div>
//                   <h3 className="text-base font-bold text-white mb-2">
//                     {s.title}
//                   </h3>
//                   <p className="text-xs text-gray-400 leading-relaxed">{s.desc}</p>
//                 </motion.div>
//               );
//             })}
//           </div>
//         </div>
//       </section>

//       {/* ================= WHY US ================= */}
//       <section className="max-w-6xl mx-auto px-4 py-24 grid lg:grid-cols-2 gap-12 items-center">
//         <motion.div
//           initial={{ opacity: 0, x: -30 }}
//           whileInView={{ opacity: 1, x: 0 }}
//           viewport={{ once: true }}
//         >
//           <span className="text-emerald-400 text-xs font-mono uppercase tracking-widest">
//             Why Freshers Choose Us
//           </span>
//           <h2 className="text-3xl md:text-4xl font-bold text-white mt-2 leading-tight">
//             Stop Struggling With <br />
//             <span className="text-emerald-400">Canva & Word Templates</span>
//           </h2>
//           <p className="text-gray-400 mt-4 leading-relaxed">
//             Most freshers waste hours fighting with design tools, ending up with
//             messy CVs. We replace that struggle with a guided system that does the
//             hard part for you.
//           </p>

//           <ul className="mt-6 space-y-3">
//             {[
//               "No design skills required — ever",
//               "ATS-friendly formatting built in",
//               "Guided prompts for every section",
//               "Portfolio + CV from the same data",
//               "Your own shareable personal link",
//             ].map((point) => (
//               <li key={point} className="flex items-start gap-3 text-sm text-gray-300">
//                 <CheckCircle2 size={18} className="text-emerald-400 shrink-0 mt-0.5" />
//                 {point}
//               </li>
//             ))}
//           </ul>

//           <Link
//             to="/register"
//             className="inline-flex items-center gap-2 mt-8 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold px-6 py-3 rounded-xl transition shadow-lg shadow-emerald-600/20"
//           >
//             Start Building Free <ArrowRight size={16} />
//           </Link>
//         </motion.div>

//         <motion.div
//           initial={{ opacity: 0, x: 30 }}
//           whileInView={{ opacity: 1, x: 0 }}
//           viewport={{ once: true }}
//           className="grid grid-cols-2 gap-4"
//         >
//           {[
//             { icon: Palette, t: "No Design Skills", d: "We handle layout & style" },
//             { icon: GraduationCap, t: "Fresher-Focused", d: "Prompts made for you" },
//             { icon: ShieldCheck, t: "ATS Friendly", d: "Passes screening bots" },
//             { icon: Zap, t: "Instant Export", d: "PDF in one click" },
//           ].map((item, i) => {
//             const Icon = item.icon;
//             return (
//               <motion.div
//                 key={item.t}
//                 initial={{ opacity: 0, scale: 0.9 }}
//                 whileInView={{ opacity: 1, scale: 1 }}
//                 viewport={{ once: true }}
//                 transition={{ delay: i * 0.1 }}
//                 className="bg-[#161b22] border border-[#30363d] rounded-2xl p-5 hover:border-emerald-500/40 transition"
//               >
//                 <Icon size={22} className="text-emerald-400 mb-3" />
//                 <h4 className="text-sm font-bold text-white">{item.t}</h4>
//                 <p className="text-xs text-gray-400 mt-1">{item.d}</p>
//               </motion.div>
//             );
//           })}
//         </motion.div>
//       </section>

//       {/* ================= FAQ ================= */}
//       <section id="faq" className="bg-[#161b22]/40 border-y border-[#30363d]">
//         <div className="max-w-3xl mx-auto px-4 py-24">
//           <motion.div
//             initial={{ opacity: 0, y: 20 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true }}
//             className="text-center mb-12"
//           >
//             <span className="text-emerald-400 text-xs font-mono uppercase tracking-widest">
//               Questions
//             </span>
//             <h2 className="text-3xl md:text-4xl font-bold text-white mt-2">
//               Frequently Asked
//             </h2>
//           </motion.div>

//           <div className="space-y-3">
//             {faqs.map((f, i) => (
//               <motion.details
//                 key={f.q}
//                 initial={{ opacity: 0, y: 15 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 viewport={{ once: true }}
//                 transition={{ delay: i * 0.08 }}
//                 className="group bg-[#0d1117] border border-[#30363d] rounded-xl p-5 cursor-pointer hover:border-emerald-500/40 transition"
//               >
//                 <summary className="flex items-center justify-between text-sm font-semibold text-white list-none">
//                   {f.q}
//                   <span className="text-emerald-400 group-open:rotate-45 transition text-xl leading-none">
//                     +
//                   </span>
//                 </summary>
//                 <p className="text-sm text-gray-400 mt-3 leading-relaxed">{f.a}</p>
//               </motion.details>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* ================= CTA ================= */}
//       <section className="max-w-6xl mx-auto px-4 py-24">
//         <motion.div
//           initial={{ opacity: 0, scale: 0.95 }}
//           whileInView={{ opacity: 1, scale: 1 }}
//           viewport={{ once: true }}
//           className="relative bg-gradient-to-br from-emerald-600/20 via-[#161b22] to-sky-600/20 border border-emerald-500/30 rounded-3xl p-10 md:p-16 text-center overflow-hidden"
//         >
//           <div className="absolute inset-0 -z-10">
//             <div className="absolute top-0 left-1/4 w-72 h-72 bg-emerald-500/20 rounded-full blur-3xl" />
//             <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-sky-500/20 rounded-full blur-3xl" />
//           </div>

//           <h2 className="text-3xl md:text-4xl font-bold text-white leading-tight">
//             Ready to Build Your First <br />
//             <span className="text-emerald-400">Professional Portfolio?</span>
//           </h2>
//           <p className="text-gray-400 mt-4 max-w-xl mx-auto">
//             Join thousands of freshers who turned their blank CV into a standout
//             portfolio — in minutes, for free.
//           </p>
//           <Link
//             to="/register"
//             className="inline-flex items-center gap-2 mt-8 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold px-8 py-3.5 rounded-xl transition shadow-xl shadow-emerald-600/30"
//           >
//             Get Started — It's Free <ArrowRight size={18} />
//           </Link>
//         </motion.div>
//       </section>

//       {/* ================= FOOTER ================= */}
//       <footer className="border-t border-[#30363d] bg-[#0d1117]">
//         <div className="max-w-6xl mx-auto px-4 py-10 flex flex-col md:flex-row items-center justify-between gap-4">
//           <div className="flex items-center gap-2">
//             <div className="w-7 h-7 rounded-lg bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center">
//               <Sparkles size={14} className="text-emerald-400" />
//             </div>
//             <span className="font-bold text-white">PortfolioKit</span>
//           </div>
//           <p className="text-xs text-gray-500 text-center">
//             © {new Date().getFullYear()} PortfolioKit. Built for freshers, by freshers.
//           </p>
//           <div className="flex items-center gap-5 text-xs text-gray-400">
//             <Link to="/login" className="hover:text-emerald-400 transition">Login</Link>
//             <Link to="/register" className="hover:text-emerald-400 transition">Register</Link>
//           </div>
//         </div>
//       </footer>
//     </div>
//   );
// };

// export default LandingPage;