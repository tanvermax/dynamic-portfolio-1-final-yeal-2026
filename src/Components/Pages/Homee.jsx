import React from "react";
import { motion } from "framer-motion";
import "./home.css";
import { GoDownload } from "react-icons/go";
import { CiLinkedin } from "react-icons/ci";
import { VscGithub } from "react-icons/vsc";
import useCollection from "../../hooks/useCollection";
import { Link, useParams } from "react-router-dom";

const Homee = () => {
  const { username } = useParams(); // 👈 URL থেকে username নেওয়া হলো
  // API কলের সময় username পাঠানো হলো
  const { data: hero, loading } = useCollection(username ? `/public/${username}/hero` : "/hero");

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center text-emerald-400 font-mono text-sm">
        <span className="animate-pulse">Loading hero...</span>
      </div>
    );
  }

  if (!hero) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-gray-500 text-sm">
        <p>No hero data found for this user.</p>
        <p className="text-xs mt-2">Please add via admin panel.</p>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen flex items-center py-12 px-4 md:px-8 overflow-hidden">
      {/* Background Glow Effects */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-emerald-500/10 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-sky-500/10 rounded-full blur-3xl -z-10" />

      <div className="max-w-6xl mx-auto w-full grid lg:grid-cols-2 gap-12 items-center">
        
        {/* Text Section */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-6"
        >
          <div>
            <span className="inline-block text-emerald-400 font-mono text-xs md:text-sm tracking-widest uppercase bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 rounded-full mb-4">
              {hero.greeting || "Welcome to my portfolio"}
            </span>
            <h1 className="text-4xl md:text-6xl font-bold leading-tight text-white">
              Hi, I'm <br />
              <span className="bg-gradient-to-r from-emerald-400 to-sky-400 bg-clip-text text-transparent">
                {hero.name}
              </span>
            </h1>
            <h2 className="text-lg md:text-xl text-gray-300 font-medium mt-3">
              {hero.title}
            </h2>
            <p className="text-gray-400 text-sm md:text-base leading-relaxed mt-4 max-w-lg">
              {hero.description}
            </p>
          </div>

          <div className="pt-4 flex flex-wrap items-center gap-4">
            {/* Fixed CV Link */}
            <Link
              to={username ? `/u/${username}/resume` : "/resume"} 
              className="group bg-emerald-600 hover:bg-emerald-500 text-white font-semibold px-6 py-3.5 rounded-xl flex items-center gap-2 shadow-lg shadow-emerald-600/30 transition-all duration-300 hover:-translate-y-0.5"
            >
              <GoDownload size={20} className="group-hover:animate-bounce" /> 
              Generate Resume / CV
            </Link>

            {/* Social Links */}
            <div className="flex items-center gap-3">
              {hero.github && (
                <a
                  href={hero.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="GitHub"
                  className="p-3.5 border border-[#30363d] hover:border-emerald-500/50 rounded-xl text-gray-400 hover:text-emerald-400 bg-[#161b22] hover:bg-emerald-500/10 transition-all duration-300 hover:-translate-y-0.5"
                >
                  <VscGithub size={22} />
                </a>
              )}
              {hero.linkedin && (
                <a
                  href={hero.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="LinkedIn"
                  className="p-3.5 border border-[#30363d] hover:border-emerald-500/50 rounded-xl text-gray-400 hover:text-emerald-400 bg-[#161b22] hover:bg-emerald-500/10 transition-all duration-300 hover:-translate-y-0.5"
                >
                  <CiLinkedin size={22} />
                </a>
              )}
            </div>
          </div>
        </motion.div>

        {/* Image Section */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex justify-center lg:justify-end relative"
        >
          {hero.image ? (
            <div className="relative">
              {/* Decorative background behind image */}
              <div className="absolute inset-0 bg-gradient-to-tr from-emerald-500 to-sky-500 rounded-3xl blur-2xl opacity-20 -z-10 transform scale-105" />
              <img
                className="w-72 h-72 md:w-96 md:h-96 rounded-3xl object-cover border-2 border-[#30363d] shadow-2xl"
                src={hero.image}
                alt={hero.name}
              />
            </div>
          ) : (
            <div className="w-72 h-72 md:w-96 md:h-96 rounded-3xl bg-[#161b22] border border-[#30363d] flex items-center justify-center text-gray-600 text-sm">
              No Image Uploaded
            </div>
          )}
        </motion.div>

      </div>
    </div>
  );
};

export default Homee;