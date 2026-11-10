import { createContext, useContext, useEffect, useState } from "react";
import axiosInstance from "../../api/axiosInstance";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // App চালু হলে একবার check করবে user logged in কিনা
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const res = await axiosInstance.get("/auth/me");
        setUser(res.data?.data || res.data?.user || null);
      } catch {
        setUser(null);
      } finally {
        setLoading(false);
      }
    };
    checkAuth();
  }, []);

  // 401 হলে logout
  useEffect(() => {
    const handleUnauthorized = () => setUser(null);
    window.addEventListener("auth:unauthorized", handleUnauthorized);
    return () =>
      window.removeEventListener("auth:unauthorized", handleUnauthorized);
  }, []);

  // Login
  const login = async (email, password) => {
    const res = await axiosInstance.post("/auth/login", { email, password });
    const loggedInUser = res.data?.data || res.data?.user || null;
    setUser(loggedInUser);
    return loggedInUser;
  };

  // Logout
  const logout = async () => {
    try {
      await axiosInstance.post("/auth/logout");
    } catch {
      // ignore
    }
    setUser(null);
  };

  const value = {
    user,
    loading,
    login,
    logout,
    isAuthenticated: !!user,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

// custom hook
export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
};