import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../interceptor/context/AuthContext";
import axiosInstance from "../../api/axiosInstance";
import {
  LayoutDashboard,
  FolderKanban,
  Code2,
  GraduationCap,
  Briefcase,
  Newspaper,
  Mail,
  MailWarning,
  ArrowRight,
  Loader2,
} from "lucide-react";

const Dashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [stats, setStats] = useState({
    projects: null,
    skills: null,
    education: null,
    experience: null,
    blogs: null,
    messages: null,
    unreadMessages: null,
  });
  const [recentMessages, setRecentMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadAll = async () => {
      setLoading(true);
      setError("");
      try {
        // সব endpoint parallel fetch
        const [proj, skills, edu, exp, blogs, msgs] = await Promise.allSettled([
          axiosInstance.get("/projects"),
          axiosInstance.get("/skills"),
          axiosInstance.get("/education"),
          axiosInstance.get("/experience"),
          axiosInstance.get("/blogs"),
          axiosInstance.get("/messages"),
        ]);

        const getArr = (res) =>
          res.status === "fulfilled" ? res.value.data?.data || [] : [];

        const projects = getArr(proj);
        const skillList = getArr(skills);
        const eduList = getArr(edu);
        const expList = getArr(exp);
        const blogList = getArr(blogs);
        const msgList = getArr(msgs);

        const unread = msgList.filter((m) => !m.isRead).length;

        setStats({
          projects: projects.length,
          skills: skillList.length,
          education: eduList.length,
          experience: expList.length,
          blogs: blogList.length,
          messages: msgList.length,
          unreadMessages: unread,
        });

        // recent 3 messages
        setRecentMessages(msgList.slice(0, 3));
      } catch (err) {
        setError(err?.message || "Failed to load stats");
      } finally {
        setLoading(false);
      }
    };

    loadAll();
  }, []);

  const statCards = [
    {
      label: "Projects",
      value: stats.projects,
      icon: FolderKanban,
      color: "emerald",
      to: "/admin/projects",
    },
    {
      label: "Skills",
      value: stats.skills,
      icon: Code2,
      color: "sky",
      to: "/admin/skills",
    },
    {
      label: "Education",
      value: stats.education,
      icon: GraduationCap,
      color: "violet",
      to: "/admin/education",
    },
    {
      label: "Experience",
      value: stats.experience,
      icon: Briefcase,
      color: "amber",
      to: "/admin/experience",
    },
    {
      label: "Blogs",
      value: stats.blogs,
      icon: Newspaper,
      color: "rose",
      to: "/admin/blogs",
    },
    {
      label: "Messages",
      value: stats.messages,
      icon: Mail,
      color: "cyan",
      to: "/admin/messages",
      badge: stats.unreadMessages,
    },
  ];

  // color class map (Tailwind JIT-এর জন্য hardcoded)
  const colorMap = {
    emerald: "text-emerald-400",
    sky: "text-sky-400",
    violet: "text-violet-400",
    amber: "text-amber-400",
    rose: "text-rose-400",
    cyan: "text-cyan-400",
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center gap-3 border-b border-[#30363d] pb-4">
        <LayoutDashboard className="text-emerald-400" size={24} />
        <div>
          <h1 className="text-2xl font-bold text-white">Dashboard</h1>
          <p className="text-xs text-gray-400 font-mono">
            Welcome back, {user?.name || user?.email || "Admin"}
          </p>
        </div>
      </div>

      {/* Error */}
      {error && (
        <div className="text-xs bg-red-950/40 border border-red-800/50 rounded-md px-3 py-2 text-red-300">
          {error}
        </div>
      )}

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {statCards.map(({ label, value, icon: Icon, color, to, badge }) => (
          <Link
            key={label}
            to={to}
            className="bg-gray-900 border border-gray-800 rounded-xl p-5 hover:border-emerald-500/40 transition relative group"
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-[10px] text-gray-400 font-mono uppercase tracking-wider">
                {label}
              </span>
              <Icon size={18} className={colorMap[color]} />
            </div>
            <div className="flex items-end justify-between">
              {loading ? (
                <Loader2 size={20} className="animate-spin text-gray-600" />
              ) : (
                <p className="text-2xl font-bold text-white">{value ?? "—"}</p>
              )}

              {/* Unread badge */}
              {badge > 0 && (
                <span className="bg-red-500 text-white text-[10px] font-bold rounded-full px-2 py-0.5">
                  {badge}
                </span>
              )}
            </div>

            {/* Hover arrow */}
            <ArrowRight
              size={12}
              className="absolute bottom-3 right-3 text-gray-600 group-hover:text-emerald-400 transition"
            />
          </Link>
        ))}
      </div>

      {/* Two-column: Quick Start + Recent Messages */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Quick Start */}
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
          <h2 className="text-lg font-bold text-white mb-4">Quick Start</h2>
          <ul className="text-sm text-gray-400 space-y-2.5">
            <li className="flex items-start gap-2">
              <span className="text-emerald-400 mt-0.5">•</span>
              Use the sidebar to manage each section of your portfolio.
            </li>
            <li className="flex items-start gap-2">
              <span className="text-emerald-400 mt-0.5">•</span>
              All changes are saved to the backend database instantly.
            </li>
            <li className="flex items-start gap-2">
              <span className="text-emerald-400 mt-0.5">•</span>
              Click "View Public Site" (in sidebar) to see how visitors see your portfolio.
            </li>
            <li className="flex items-start gap-2">
              <span className="text-emerald-400 mt-0.5">•</span>
              Check Messages to respond to visitor inquiries.
            </li>
          </ul>

          <div className="mt-6 pt-4 border-t border-gray-800 flex flex-wrap gap-2">
            <Link
              to="/"
              className="text-xs bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2 rounded-lg font-medium transition"
            >
              View Public Site →
            </Link>
            <Link
              to="/admin/projects"
              className="text-xs bg-gray-800 hover:bg-gray-700 text-gray-200 px-4 py-2 rounded-lg font-medium transition"
            >
              Manage Projects
            </Link>
          </div>
        </div>

        {/* Recent Messages */}
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <MailWarning size={18} className="text-amber-400" />
              Recent Messages
            </h2>
            {stats.unreadMessages > 0 && (
              <span className="text-[10px] bg-red-500 text-white rounded-full px-2 py-0.5 font-bold">
                {stats.unreadMessages} new
              </span>
            )}
          </div>

          {loading ? (
            <p className="text-emerald-400 font-mono text-xs">Loading...</p>
          ) : recentMessages.length === 0 ? (
            <div className="text-center py-8">
              <Mail size={32} className="text-gray-700 mx-auto mb-2" />
              <p className="text-gray-500 text-sm">No messages yet.</p>
            </div>
          ) : (
            <div className="space-y-3">
              {recentMessages.map((msg) => (
                <div
                  key={msg._id}
                  className={`p-3 rounded-lg border ${
                    msg.isRead
                      ? "bg-gray-950/40 border-gray-800"
                      : "bg-amber-950/20 border-amber-800/40"
                  }`}
                >
                  <div className="flex justify-between items-start gap-2">
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold text-white truncate">
                        {msg.name}
                      </p>
                      <p className="text-xs text-gray-500 truncate">
                        {msg.email}
                      </p>
                    </div>
                    {!msg.isRead && (
                      <span className="text-[10px] text-amber-400 font-bold shrink-0">
                        NEW
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-gray-400 mt-2 line-clamp-2">
                    {msg.message}
                  </p>
                </div>
              ))}
            </div>
          )}

          {recentMessages.length > 0 && (
            <Link
              to="/admin/messages"
              className="mt-4 inline-flex items-center gap-1 text-xs text-emerald-400 hover:underline font-semibold"
            >
              View all messages <ArrowRight size={12} />
            </Link>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;