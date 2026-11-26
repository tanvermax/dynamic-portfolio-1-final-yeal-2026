import { NavLink, Outlet, useNavigate, Link } from "react-router-dom";
import {
  LayoutDashboard,
  User,
  BookOpen,
  GraduationCap,
  Briefcase,
  FolderKanban,
  Mail,
  LogOut,
  Home,
  Code2,
} from "lucide-react";
import { useAuth } from "../../interceptor/context/AuthContext";

const menu = [
  { to: "/admin", label: "Dashboard", icon: LayoutDashboard, end: true },
  { to: "/admin/hero", label: "Hero Section", icon: User },
  { to: "/admin/about", label: "About", icon: BookOpen },
  { to: "/admin/skills", label: "Skills", icon: Code2 },
  { to: "/admin/education", label: "Education", icon: GraduationCap },
  { to: "/admin/experience", label: "Experience", icon: Briefcase },
  { to: "/admin/projects", label: "Projects", icon: FolderKanban },
  { to: "/admin/contact", label: "Contact Info", icon: Mail },
    { to: "/admin/messages", label: "Messages", icon: Mail },
    { to: "/admin/blogs", label: "Blogs", icon: Mail },
    { to: "/admin/resume", label: "Resume", icon: Mail },

];

const AdminLayout = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/admin/login", { replace: true });
  };

  return (
    <div className="min-h-screen flex bg-[#0d1117] text-gray-300">
      {/* Sidebar */}
      <aside className="w-64 bg-[#161b22] border-r border-[#30363d] flex flex-col fixed h-screen">
        <div className="p-6 border-b border-[#30363d]">
          <h1 className="text-base font-bold text-white">Admin Panel</h1>
          <p className="text-xs text-emerald-400 font-mono mt-1 truncate">
            {user?.email || user?.name || "Administrator"}
          </p>
        </div>

        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {menu.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition ${
                  isActive
                    ? "bg-[#21262d] text-emerald-400 border-l-2 border-emerald-400"
                    : "text-gray-400 hover:text-white hover:bg-[#21262d]/60"
                }`
              }
            >
              <Icon size={16} />
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="p-4 border-t border-[#30363d] space-y-2">
          <Link
            to="/"
            className="flex items-center gap-3 px-3 py-2 text-sm text-gray-400 hover:text-white rounded-lg hover:bg-[#21262d]/60 transition"
          >
            <Home size={16} /> View Public Site
          </Link>
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 w-full px-3 py-2 text-sm text-red-400 hover:text-red-300 rounded-lg hover:bg-red-950/30 transition"
          >
            <LogOut size={16} /> Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 ml-64 p-8">
        <Outlet />
      </main>
    </div>
  );
};

export default AdminLayout;