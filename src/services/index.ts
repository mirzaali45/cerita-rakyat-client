import api from "@/lib/api";
import { AuthResponse, Cerita, Kategori, Progress, QuizResult, User } from "@/types";

// Auth Service
export const authService = {
  login: async (email: string, password: string): Promise<AuthResponse> => {
    const { data } = await api.post("/auth/login", { email, password });
    return data.data;
  },

  register: async (nama: string, email: string, password: string): Promise<AuthResponse> => {
    const { data } = await api.post("/auth/register", { nama, email, password });
    return data.data;
  },

  getProfile: async (): Promise<User> => {
    const { data } = await api.get("/auth/profile");
    return data.data;
  },

  updateProfile: async (payload: { nama?: string; avatar?: string }): Promise<User> => {
    const { data } = await api.put("/auth/profile", payload);
    return data.data;
  },
};

// Kategori Service
export const kategoriService = {
  getAll: async (): Promise<Kategori[]> => {
    const { data } = await api.get("/kategori");
    return data.data;
  },
};

// Cerita Service
// export const ceritaService = {
//   getAll: async (params?: { kategoriId?: string; search?: string }): Promise<Cerita[]> => {
//     const { data } = await api.get("/cerita", { params: { ...params, status: "PUBLISHED" } });
//     return data.data;
//   },

//   getById: async (id: string): Promise<Cerita> => {
//     const { data } = await api.get(`/cerita/${id}`);
//     return data.data;
//   },

//   incrementView: async (id: string): Promise<void> => {
//     await api.post(`/cerita/${id}/view`);
//   },
// };
// Cerita Service
export const ceritaService = {
  getAll: async (params?: { kategoriId?: string; search?: string }): Promise<Cerita[]> => {
    const { data } = await api.get("/cerita", { params: { ...params, status: "PUBLISHED" } });
    return data.data;
  },

  getById: async (id: string): Promise<Cerita> => {
    const { data } = await api.get(`/cerita/${id}`);
    return data.data;
  },

  incrementView: async (id: string): Promise<void> => {
    try {
      await api.post(`/cerita/${id}/view`);
    } catch {
      // Silent fail - view count is not critical
      console.log("Failed to increment view");
    }
  },
};

// Progress Service
// export const progressService = {
//   getAll: async (): Promise<Progress[]> => {
//     const { data } = await api.get("/progress");
//     return data.data;
//   },

//   getByceritaId: async (ceritaId: string): Promise<Progress | null> => {
//     try {
//       const { data } = await api.get(`/progress/cerita/${ceritaId}`);
//       return data.data;
//     } catch {
//       return null;
//     }
//   },

//   update: async (ceritaId: string, lastSceneUrutan: number, completed: boolean = false): Promise<Progress> => {
//     const { data } = await api.post("/progress", { ceritaId, lastSceneUrutan, completed });
//     return data.data;
//   },
// };
// Progress Service
export const progressService = {
  getAll: async (): Promise<Progress[]> => {
    try {
      const { data } = await api.get("/progress");
      return data.data;
    } catch {
      return [];  // Return empty array instead of throwing
    }
  },

  getByceritaId: async (ceritaId: string): Promise<Progress | null> => {
    try {
      const { data } = await api.get(`/progress/cerita/${ceritaId}`);
      return data.data;
    } catch {
      return null;
    }
  },

  update: async (ceritaId: string, lastSceneUrutan: number, completed: boolean = false): Promise<Progress | null> => {
    try {
      const { data } = await api.post("/progress", { ceritaId, lastSceneUrutan, completed });
      return data.data;
    } catch {
      return null;  // Return null instead of throwing
    }
  },
};


// Quiz Result Service
// export const quizResultService = {
//   getAll: async (): Promise<QuizResult[]> => {
//     const { data } = await api.get("/quiz-results");
//     return data.data;
//   },

//   getByCeritaId: async (ceritaId: string): Promise<QuizResult | null> => {
//     try {
//       const { data } = await api.get(`/quiz-results/cerita/${ceritaId}`);
//       return data.data;
//     } catch {
//       return null;
//     }
//   },

//   submit: async (ceritaId: string, score: number, totalQuestions: number): Promise<QuizResult> => {
//     const { data } = await api.post("/quiz-results", { ceritaId, score, totalQuestions });
//     return data.data;
//   },
// };
// Quiz Result Service
export const quizResultService = {
  getAll: async (): Promise<QuizResult[]> => {
    try {
      const { data } = await api.get("/quiz-results");
      return data.data;
    } catch {
      return [];  // Return empty array instead of throwing
    }
  },

  getByCeritaId: async (ceritaId: string): Promise<QuizResult | null> => {
    try {
      const { data } = await api.get(`/quiz-results/cerita/${ceritaId}`);
      return data.data;
    } catch {
      return null;
    }
  },

  submit: async (ceritaId: string, score: number, totalQuestions: number): Promise<QuizResult | null> => {
    try {
      const { data } = await api.post("/quiz-results", { ceritaId, score, totalQuestions });
      return data.data;
    } catch {
      return null;  // Return null instead of throwing
    }
  },
};
