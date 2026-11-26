import { createBrowserRouter } from "react-router-dom";

// Layouts
import Mainlayout from "../Components/MainLayout/Mainlayout";
import AdminLayout from "../Components/Admin/AdminLayout";
import PrivateRoute from "./PrivateRoute";

// Public Pages
import Home from "../Components/Home/Home";
import Aboutme from "../Components/Pages/Aboutme";
import Skilss from "../Components/Pages/Skilss";
import Service from "../Components/Pages/Service";
import Portfolio from "../Components/Pages/Portfolio";
import Blog from "../Components/Pages/Blog";
import Contact from "../Components/Pages/Contact";
import Resume from "../Components/Pages/Resume"; // 👈 Resume ইম্পোর্ট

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

export const routs = createBrowserRouter([
  // ============ PUBLIC ROUTES ============
  {
    path: "/",
    element: <Mainlayout />,
    children: [
      { index: true, element: <Home /> },
      { path: "about", element: <Aboutme /> },
      { path: "skills", element: <Skilss /> },
      { path: "service", element: <Service /> },
      { path: "portfolio", element: <Portfolio /> },
      { path: "blog", element: <Blog /> },
      { path: "contact", element: <Contact /> },
      { path: "resume", element: <Resume /> }, // 👈 পাবলিক রাউটের ভেতর Resume বসানো হলো
    ],
  },

  // ============ AUTH ROUTES ============
  { path: "/admin/login", element: <Login /> },
  { path: "/admin/register", element: <Register /> },

  // ============ ADMIN ROUTES (Protected) ============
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
      { path: "resume", element: <Resume /> }, // 👈 পাবলিক রাউটের ভেতর Resume বসানো হলো

    ],
  },
]);