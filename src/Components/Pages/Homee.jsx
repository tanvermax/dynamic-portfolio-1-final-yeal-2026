import React from "react";
import { motion } from "framer-motion";
import "./home.css";
import { GoDownload } from "react-icons/go";
import { CiLinkedin } from "react-icons/ci";
import { VscGithub } from "react-icons/vsc";
import useCollection from "../../hooks/useCollection";

const Homee = () => {
  const { data: hero, loading } = useCollection("/hero");

  if (loading) {
    return (
      <div className="py-8 px-4 max-w-6xl mx-auto text-emerald-400 font-mono text-sm">
        Loading hero...
      </div>
    );
  }

  if (!hero) {
    return (
      <div className="py-8 px-4 max-w-6xl mx-auto text-gray-500 text-sm">
        No hero data. Please add via admin panel.
      </div>
    );
  }

  return (
    <div className="grid lg:grid-cols-2 gap-8 items-center py-8 px-4 max-w-6xl mx-auto">
      <div>
        <div className="space-y-4">
          <span className="text-emerald-400 font-mono text-sm tracking-widest uppercase">
            {hero.greeting}
          </span>
          <h1 className="text-3xl md:text-5xl font-bold leading-tight text-white">
            Hi, I'm <span className="text-emerald-400">{hero.name}</span>
          </h1>
          <h2 className="text-lg md:text-xl text-gray-300 font-medium">
            {hero.title}
          </h2>
          <p className="text-gray-400 text-sm md:text-base leading-relaxed pt-2">
            {hero.description}
          </p>
        </div>

        <div className="mt-8 space-y-6">
          <div className="flex flex-wrap items-center gap-4">
            {hero.cvLink && (
              <a
                href={hero.cvLink}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-emerald-600 hover:bg-emerald-500 text-white font-medium px-6 py-3 rounded-lg flex items-center gap-2 shadow-lg transition duration-300"
              >
                <GoDownload size={20} /> Download Academic CV
              </a>
            )}

            <div className="flex items-center gap-3">
              {hero.github && (
                <a
                  href={hero.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 border border-emerald-500/50 rounded-lg text-emerald-400 hover:bg-emerald-500/10 transition"
                >
                  <VscGithub size={22} />
                </a>
              )}
              {hero.linkedin && (
                <a
                  href={hero.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 border border-emerald-500/50 rounded-lg text-emerald-400 hover:bg-emerald-500/10 transition"
                >
                  <CiLinkedin size={22} />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>

      {hero.image && (
        <div className="flex justify-center">
          <img
            className="h-80 md:h-[420px] rounded-2xl object-contain drop-shadow-2xl"
            src={hero.image}
            alt={hero.name}
          />
        </div>
      )}
    </div>
  );
};

export default Homee;