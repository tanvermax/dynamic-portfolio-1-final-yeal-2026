import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaNodeJs,
  FaGitAlt,
  FaPhp,
} from "react-icons/fa";

import {
  SiExpress,
  SiMongodb,
  SiTailwindcss,
  SiPostman,
  SiNextdotjs,
  SiMysql,
  SiTypescript,
  SiFirebase,
  SiRedis,
  SiDocker,
  SiVercel,
  SiPython,
} from "react-icons/si";

export const iconMap = {
  html: <FaHtml5 className="text-orange-500" />,
  css: <FaCss3Alt className="text-blue-500" />,
  javascript: <FaJs className="text-yellow-400" />,
  typescript: <SiTypescript className="text-blue-400" />,
  react: <FaReact className="text-cyan-400" />,
  nextjs: <SiNextdotjs className="text-white" />,
  tailwind: <SiTailwindcss className="text-sky-400" />,
  nodejs: <FaNodeJs className="text-green-500" />,
  express: <SiExpress className="text-gray-300" />,
  mongodb: <SiMongodb className="text-emerald-500" />,
  mysql: <SiMysql className="text-blue-500" />,
  firebase: <SiFirebase className="text-yellow-400" />,
  redis: <SiRedis className="text-red-500" />,
  docker: <SiDocker className="text-blue-400" />,
  vercel: <SiVercel className="text-white" />,
  git: <FaGitAlt className="text-orange-500" />,
  postman: <SiPostman className="text-orange-400" />,
  python: <SiPython className="text-blue-400" />,
  php: <FaPhp className="text-indigo-400" />,
};

export const iconOptions = Object.keys(iconMap);