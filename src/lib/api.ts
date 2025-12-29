// import axios from "axios";

// const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api";

// const api = axios.create({
//   baseURL: API_URL,
//   headers: {
//     "Content-Type": "application/json",
//   },
// });

// // Request interceptor - add token
// api.interceptors.request.use(
//   (config) => {
//     if (typeof window !== "undefined") {
//       const token = localStorage.getItem("token");
//       if (token) {
//         config.headers.Authorization = `Bearer ${token}`;
//       }
//     }
//     return config;
//   },
//   (error) => Promise.reject(error)
// );

// // Response interceptor - handle errors
// api.interceptors.response.use(
//   (response) => response,
//   (error) => {
//     // Auto logout if 401
//     if (error.response?.status === 401 && typeof window !== "undefined") {
//       localStorage.removeItem("token");
//       localStorage.removeItem("user");
//       window.location.href = "/login";
//     }
//     return Promise.reject(error);
//   }
// );

// export default api;
import axios from "axios";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api";

const api = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Request interceptor - add token
api.interceptors.request.use(
  (config) => {
    if (typeof window !== "undefined") {
      const token = localStorage.getItem("token");
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor - handle errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status;
    const url = error.config?.url || "";

    // Skip auto-logout for these endpoints (let try-catch handle it)
    const skipAutoLogout = [
      "/public/",
      "/auth/",
      "/progress/",
      "/quiz-results/",
      "/cerita/",  // Tambah ini juga
      "/view",
    ];

    const shouldSkip = skipAutoLogout.some((path) => url.includes(path));

    // Only auto logout if:
    // 1. Status is 401
    // 2. NOT in skip list
    // 3. In browser
    // 4. NOT on login/register page already
    const isAuthPage = typeof window !== "undefined" && 
      (window.location.pathname === "/login" || 
       window.location.pathname === "/register" ||
       window.location.pathname === "/");

    if (status === 401 && !shouldSkip && typeof window !== "undefined" && !isAuthPage) {
      console.log("Session expired, redirecting to login...");
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      window.location.href = "/login";
    }

    return Promise.reject(error);
  }
);

export default api;