import axios from "axios";

const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api/v1",
  withCredentials: true, // cookie-based JWT পাঠানোর জন্য
  headers: {
    "Content-Type": "application/json",
  },
});

// Response interceptor — 401 হলে auto logout signal
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error?.response?.status === 401) {
      // এখানে global logout চাইলে event dispatch করা যায়
      window.dispatchEvent(new Event("auth:unauthorized"));
    }
    return Promise.reject(error);
  },
);

export default axiosInstance;