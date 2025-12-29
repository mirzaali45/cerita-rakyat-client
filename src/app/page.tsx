"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { BookOpen, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function SplashPage() {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    // Check if already logged in
    const token = localStorage.getItem("token");
    if (token) {
      router.push("/home");
    }
  }, [router]);

  if (!mounted) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 flex flex-col items-center justify-center p-6 text-white">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-20 h-20 bg-white/10 rounded-full blur-xl" />
        <div className="absolute top-40 right-20 w-32 h-32 bg-white/10 rounded-full blur-xl" />
        <div className="absolute bottom-40 left-20 w-24 h-24 bg-white/10 rounded-full blur-xl" />
        <div className="absolute bottom-20 right-10 w-16 h-16 bg-white/10 rounded-full blur-xl" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center text-center animate-fade-in">
        {/* Logo */}
        <div className="w-24 h-24 bg-white/20 backdrop-blur-sm rounded-3xl flex items-center justify-center mb-6 shadow-lg">
          <BookOpen className="w-12 h-12 text-white" />
        </div>

        {/* Title */}
        <h1 className="text-4xl font-bold mb-2">Cerita Rakyat</h1>
        <h2 className="text-xl font-medium text-white/80 mb-4">Indonesia</h2>

        {/* Tagline */}
        <div className="flex items-center gap-2 text-white/90 mb-8">
          <Sparkles className="w-5 h-5" />
          <p className="text-sm">Belajar sambil bermain dengan cerita nusantara</p>
        </div>

        {/* Features */}
        <div className="grid grid-cols-3 gap-4 mb-10 text-center">
          <div className="flex flex-col items-center">
            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mb-2">
              <span className="text-2xl">📚</span>
            </div>
            <span className="text-xs text-white/80">Baca Cerita</span>
          </div>
          <div className="flex flex-col items-center">
            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mb-2">
              <span className="text-2xl">🎧</span>
            </div>
            <span className="text-xs text-white/80">Dengarkan</span>
          </div>
          <div className="flex flex-col items-center">
            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mb-2">
              <span className="text-2xl">🎯</span>
            </div>
            <span className="text-xs text-white/80">Kerjakan Quiz</span>
          </div>
        </div>

        {/* Buttons */}
        <div className="w-full max-w-xs space-y-3">
          <Button
            className="w-full bg-white text-purple-600 hover:bg-white/90 shadow-lg"
            size="lg"
            onClick={() => router.push("/login")}
          >
            Masuk
          </Button>
          <Button
            className="w-full bg-white/20 backdrop-blur-sm border-2 border-white/30 hover:bg-white/30"
            size="lg"
            onClick={() => router.push("/register")}
          >
            Daftar Akun
          </Button>
        </div>

        {/* Footer */}
        <p className="text-xs text-white/60 mt-8">
          Versi 1.0.0 • Made with ❤️ in Indonesia
        </p>
      </div>
    </div>
  );
}
