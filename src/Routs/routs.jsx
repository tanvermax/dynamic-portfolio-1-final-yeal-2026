import { createBrowserRouter, Navigate } from "react-router-dom";

// Layouts
import Mainlayout from "../Components/MainLayout/Mainlayout";
import AdminLayout from "../Components/Admin/AdminLayout";

// Landing

// Public Portfolio Pages (username-based)
import Aboutme from "../Components/Pages/Aboutme";
import Skilss from "../Components/Pages/Skilss";
import Service from "../Components/Pages/Service";
import Portfolio from "../Components/Pages/Portfolio";
import Blog from "../Components/Pages/Blog";
import Contact from "../Components/Pages/Contact";
import Resume from "../Components/Pages/Resume";

// Auth Pages
import Login from "../Components/Auth/Login";
import Register from "../Components/Auth/Register";

// Admin Pages
import Dashboard from "../Components/Admin/Dashboard";
import ManageHero from "../Components/Admin/ManageHero";
import ManageAbout from "../Components/Admin/ManageAbout";
import ManageSkills from "../Components/Admin/ManageSkills";
import ManageEducation from "../Components/Admin/ManageEducation";
import ManageExperience from "../Components/Admin/ManageExperience";
import ManageProjects from "../Components/Admin/ManageProjects";
import ManageBlogs from "../Components/Admin/ManageBlogs";
import ManageContact from "../Components/Admin/ManageContact";
import ManageMessages from "../Components/Admin/ManageMessages";
import PrivateRoute from "./PrivateRoute";
import UserPortfolio from "@/Components/Portfolio/UserPortfolio";
// import Home from "@/Components/Home/Home";

export const routs = createBrowserRouter([
  // ============ LANDING (public marketing page) ============
  { path: "/", 
    element: <><h1>Welcome to your Portfolio</h1>
    <p>please buy our plane for view you site</p></>, },

  // ============ AUTH ============
  { path: "/login", element: <Login /> },
  { path: "/register", element: <Register /> },

  // পুরোনো লিংক রক্ষার জন্য (ঐচ্ছিক)
  { path: "/admin/login", element: <Navigate to="/login" replace /> },

  // ============ PUBLIC USER PORTFOLIO (username-based) ============
  {
    path: "/u/:username",
    element: <Mainlayout />,       // পোর্টফোলিওর নিজস্ব নেভিগেশন
    children: [
      { index: true, element: <UserPortfolio /> },   // হোম সেকশন
      { path: "about", element: <Aboutme /> },
      { path: "skills", element: <Skilss /> },
      { path: "service", element: <Service /> },
      { path: "portfolio", element: <Portfolio /> },
      { path: "blog", element: <Blog /> },
      { path: "contact", element: <Contact /> },
      { path: "resume", element: <Resume /> },
    ],
  },

  // ============ ADMIN (protected, own data) ============
  {
    path: "/admin",
    element: (
      <PrivateRoute>
        <AdminLayout />
      </PrivateRoute>
    ),
    children: [
      { index: true, element: <Dashboard /> },
      { path: "hero", element: <ManageHero /> },
      { path: "about", element: <ManageAbout /> },
      { path: "skills", element: <ManageSkills /> },
      { path: "education", element: <ManageEducation /> },
      { path: "experience", element: <ManageExperience /> },
      { path: "projects", element: <ManageProjects /> },
      { path: "blogs", element: <ManageBlogs /> },
      { path: "contact", element: <ManageContact /> },
      { path: "messages", element: <ManageMessages /> },
      { path: "resume", element: <Resume /> },
    ],
  },

  // ============ FALLBACK ============
  { path: "*", element: <Navigate to="/" replace /> },
]);