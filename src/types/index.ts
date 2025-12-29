export interface User {
  id: string;
  nama: string;
  email: string;
  avatar?: string;
  role: "USER" | "ADMIN";
  isActive: boolean;
  createdAt: string;
}

export interface Kategori {
  id: string;
  nama: string;
  icon: string;
  deskripsi?: string;
  _count?: {
    cerita: number;
  };
}

export interface Cerita {
  id: string;
  judul: string;
  deskripsi?: string;
  thumbnail?: string;
  status: "DRAFT" | "PUBLISHED";
  views: number;
  kategoriId: string;
  kategori?: Kategori;
  scenes?: Scene[];
  quizzes?: Quiz[];
  createdAt: string;
  updatedAt: string;
}

export interface Scene {
  id: string;
  urutan: number;
  teks: string;
  gambar?: string;
  audio?: string;
  ceritaId: string;
}

export interface Quiz {
  id: string;
  pertanyaan: string;
  ceritaId: string;
  pilihan: Pilihan[];
}

export interface Pilihan {
  id: string;
  teks: string;
  isBenar: boolean;
  quizId: string;
}

export interface Progress {
  id: string;
  userId: string;
  ceritaId: string;
  lastSceneUrutan: number;
  completed: boolean;
  cerita?: Cerita;
  createdAt: string;
  updatedAt: string;
}

export interface QuizResult {
  id: string;
  userId: string;
  ceritaId: string;
  score: number;
  totalQuestions: number;
  cerita?: Cerita;
  createdAt: string;
}

export interface AuthResponse {
  token: string;
  user: User;
}
