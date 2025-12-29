"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { LogOut, BookOpen, Trophy, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { User, QuizResult, Progress } from "@/types";
import { progressService, quizResultService } from "@/services";

export default function ProfilePage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [stats, setStats] = useState({
    totalRead: 0,
    completed: 0,
    quizTaken: 0,
    averageScore: 0,
  });

  useEffect(() => {
    // Get user from localStorage
    const userData = localStorage.getItem("user");
    if (userData) {
      setUser(JSON.parse(userData));
    }

    // Fetch stats
    const fetchStats = async () => {
      try {
        const [progressData, quizData] = await Promise.all([
          progressService.getAll(),
          quizResultService.getAll(),
        ]);

        const completed = progressData.filter((p: Progress) => p.completed).length;
        const totalScore = quizData.reduce((acc: number, q: QuizResult) => acc + q.score, 0);
        const totalQuestions = quizData.reduce((acc: number, q: QuizResult) => acc + q.totalQuestions, 0);

        setStats({
          totalRead: progressData.length,
          completed,
          quizTaken: quizData.length,
          averageScore: totalQuestions > 0 ? Math.round((totalScore / totalQuestions) * 100) : 0,
        });
      } catch (error) {
        console.error("Failed to fetch stats:", error);
      }
    };

    fetchStats();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    router.push("/");
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 px-5 pt-12 pb-16 text-white text-center">
        <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center mx-auto mb-4 text-3xl font-bold">
          {user?.nama?.charAt(0).toUpperCase() || "?"}
        </div>
        <h1 className="text-xl font-bold">{user?.nama || "User"}</h1>
        <p className="text-white/80 text-sm">{user?.email}</p>
      </div>

      {/* Stats Cards */}
      <div className="px-5 -mt-8">
        <Card className="shadow-lg">
          <CardContent className="p-0">
            <div className="grid grid-cols-2 divide-x divide-y">
              <div className="p-4 text-center">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2">
                  <BookOpen className="w-5 h-5 text-blue-600" />
                </div>
                <p className="text-2xl font-bold text-gray-800">{stats.totalRead}</p>
                <p className="text-xs text-gray-500">Cerita Dibaca</p>
              </div>
              <div className="p-4 text-center">
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-2">
                  <span className="text-lg">✅</span>
                </div>
                <p className="text-2xl font-bold text-gray-800">{stats.completed}</p>
                <p className="text-xs text-gray-500">Selesai</p>
              </div>
              <div className="p-4 text-center">
                <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-2">
                  <span className="text-lg">❓</span>
                </div>
                <p className="text-2xl font-bold text-gray-800">{stats.quizTaken}</p>
                <p className="text-xs text-gray-500">Quiz Dikerjakan</p>
              </div>
              <div className="p-4 text-center">
                <div className="w-10 h-10 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-2">
                  <Trophy className="w-5 h-5 text-yellow-600" />
                </div>
                <p className="text-2xl font-bold text-gray-800">{stats.averageScore}%</p>
                <p className="text-xs text-gray-500">Rata-rata Skor</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Menu */}
      <div className="px-5 mt-6 space-y-3">
        <Card
          className="cursor-pointer hover:bg-gray-50 active:scale-[0.99] transition-all"
          onClick={() => router.push("/riwayat")}
        >
          <CardContent className="p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                <BookOpen className="w-5 h-5 text-blue-600" />
              </div>
              <span className="font-medium">Riwayat Bacaan</span>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </CardContent>
        </Card>

        <Card
          className="cursor-pointer hover:bg-gray-50 active:scale-[0.99] transition-all"
          onClick={handleLogout}
        >
          <CardContent className="p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                <LogOut className="w-5 h-5 text-red-600" />
              </div>
              <span className="font-medium text-red-600">Keluar</span>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </CardContent>
        </Card>
      </div>

      {/* App Version */}
      <p className="text-center text-xs text-gray-400 mt-8">
        Cerita Rakyat Indonesia v1.0.0
      </p>
    </div>
  );
}
