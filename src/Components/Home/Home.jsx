import React, { useEffect, useRef, useState } from "react";
import {
  User,
  BookOpen,
  Code,
  FileText,
  Mail,
  GraduationCap,
  Github,
  Linkedin,
  LogIn,
  LayoutDashboard,
} from "lucide-react";
import { Link, useParams, useNavigate } from "react-router-dom"; // 👈 useParams এবং useNavigate যোগ করা হলো

import Homee from "../Pages/Homee";
import Aboutme from "../Pages/Aboutme";
import Skilss from "../Pages/Skilss";
import Portfolio from "../Pages/Portfolio";
import Contact from "../Pages/Contact";
import Blog from "../Pages/Blog";
import { useAuth } from "../../interceptor/context/AuthContext";

const Home = () => {
  const { username } = useParams(); // 👈 URL থেকে username নিচ্ছে
  const navigate = useNavigate();
  const { user } = useAuth(); 

  const homeRef = useRef(null);
  const aboutRef = useRef(null);
  const researchRef = useRef(null);
  const projectsRef = useRef(null);
  const skillsRef = useRef(null);
  const blogsRef = useRef(null);
  const contactRef = useRef(null);

  const sections = {
    home: homeRef,
    about: aboutRef,
    research: researchRef,
    projects: projectsRef,
    skills: skillsRef,
    blogs: blogsRef,
    contact: contactRef,
  };

  const [visibleSection, setVisibleSection] = useState("home");

  const scrollToSection = (section) => {
    sections[section]?.current?.scrollIntoView({ behavior: "smooth" });
    setVisibleSection(section);
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntry = entries.find((entry) => entry.isIntersecting);
        if (visibleEntry) setVisibleSection(visibleEntry.target.id);
      },
      { threshold: 0.3 }
    );

    Object.values(sections).forEach((ref) => {
      if (ref.current) observer.observe(ref.current);
    });

    return () => {
      Object.values(sections).forEach((ref) => {
        if (ref.current) observer.unobserve(ref.current);
      });
    };
  }, []);

  const menuItems = [
    { id: "home", label: "Overview", icon: <User size={18} /> },
    { id: "about", label: "Biography & Edu", icon: <GraduationCap size={18} /> },
    { id: "research", label: "Research & Pubs", icon: <BookOpen size={18} /> },
    { id: "projects", label: "Selected Projects", icon: <Code size={18} /> },
    { id: "skills", label: "Skills & Tools", icon: <FileText size={18} /> },
    { id: "blogs", label: "Blogs", icon: <FileText size={18} /> },
    { id: "contact", label: "Contact", icon: <Mail size={18} /> },
  ];

  // 👇 যদি ইউজার লগইন থাকে কিন্তু URL-এ username না থাকে, তবে তাকে তার নিজের পোর্টফোলিওতে পাঠিয়ে দেবে
  const goToDashboard = () => {
    if (user) {
      // এখানে ধরে নিচ্ছি user অবজেক্টে username আছে
      if (!username && user.username) {
        navigate(`/u/${user.username}`);
      } else {
        navigate("/admin");
      }
    } else {
      navigate("/login");
    }
  };

  return (
    <div className="flex min-h-screen">
      {/* Fixed Academic Sidebar */}
      <aside className="w-64 fixed h-screen bg-[#161b22] border-r border-[#30363d] p-6 flex flex-col justify-between hidden md:flex z-50">
        <div>
          <div className="mb-8">
            <h1 className="text-xl font-bold text-white tracking-wide">
              {username ? `${username}'s Portfolio` : "Nokhatro Saha"}
            </h1>
            <p className="text-xs text-emerald-400 mt-1 font-mono">
              CS Researcher & Developer
            </p>
          </div>

          <nav className="space-y-1">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`flex items-center gap-3 w-full px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                  visibleSection === item.id
                    ? "bg-[#21262d] text-emerald-400 border-l-2 border-emerald-400"
                    : "text-gray-400 hover:text-white hover:bg-[#21262d]/50"
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            ))}
          </nav>
        </div>

        {/* Action / CV Download */}
        <div className="space-y-3 pt-6 border-t border-[#30363d]">
          <Link
            to={`/u/${username || "default"}/resume`} // 👈 Resume লিংক dynamic করা হলো
            className="flex items-center justify-center gap-2 w-full py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold rounded-md transition"
          >
            <FileText size={14} /> Generate CV (PDF)
          </Link>

          {/* 👇 LOGIN / DASHBOARD BUTTON */}
          <button
            onClick={goToDashboard}
            className="flex items-center justify-center gap-2 w-full py-2 bg-[#21262d] hover:bg-[#30363d] text-emerald-400 text-xs font-semibold rounded-md border border-[#30363d] transition"
          >
            {user ? (
              <>
                <LayoutDashboard size={14} /> Dashboard
              </>
            ) : (
              <>
                <LogIn size={14} /> Admin Login
              </>
            )}
          </button>

          <div className="flex justify-center gap-4 text-gray-400 pt-2">
            <a href="https://github.com" target="_blank" rel="noreferrer" className="hover:text-white">
              <Github size={18} />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="hover:text-white">
              <Linkedin size={18} />
            </a>
          </div>
        </div>
      </aside>

      {/* Main Content Viewport */}
      <main className="flex-1 md:ml-64 p-6 md:p-12 max-w-5xl mx-auto space-y-24">
        <section ref={homeRef} id="home" className="scroll-mt-12">
          <Homee username={username} /> {/* 👈 username পাস করা হলো */}
        </section>

        <section ref={aboutRef} id="about" className="scroll-mt-12">
          <Aboutme username={username} /> {/* 👈 username পাস করা হলো */}
        </section>

        <section ref={researchRef} id="research" className="scroll-mt-12">
          <div className="border-b border-[#30363d] pb-3 mb-6">
            <h2 className="text-2xl font-bold text-white flex items-center gap-2">
              <BookOpen className="text-emerald-400" size={24} /> Research Interest & Publications
            </h2>
          </div>
          <p className="text-gray-400 text-sm">
            Focus areas: Distributed Systems, Machine Learning, Full-Stack Architectures.
          </p>
        </section>

        <section ref={projectsRef} id="projects" className="scroll-mt-12">
          <Portfolio username={username} /> {/* 👈 username পাস করা হলো */}
        </section>

        <section ref={blogsRef} id="blogs" className="scroll-mt-12">
          <Blog username={username} /> {/* 👈 username পাস করা হলো */}
        </section>

        <section ref={skillsRef} id="skills" className="scroll-mt-12">
          <Skilss username={username} /> {/* 👈 username পাস করা হলো */}
        </section>

        <section ref={contactRef} id="contact" className="scroll-mt-12">
          <Contact username={username} /> {/* 👈 username পাস করা হলো */}
        </section>
      </main>
    </div>
  );
};

export default Home;