"use client";

import { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { BookOpen, ImageIcon, CheckCircle, Clock } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Progress as ProgressBar } from "@/components/ui/progress";
import { useToast } from "@/hooks/use-toast";
import { progressService, quizResultService } from "@/services";
import { Progress, QuizResult } from "@/types";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function RiwayatPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [loading, setLoading] = useState(true);
  const [progressList, setProgressList] = useState<Progress[]>([]);
  const [quizResults, setQuizResults] = useState<QuizResult[]>([]);

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const [progressData, quizData] = await Promise.all([
        progressService.getAll(),
        quizResultService.getAll(),
      ]);
      setProgressList(progressData);
      setQuizResults(quizData);
    } catch (error) {
      toast({
        title: "Error",
        description: "Gagal memuat riwayat",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  }, [toast]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString("id-ID", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b px-5 pt-12 pb-4">
        <h1 className="text-xl font-bold">Riwayat</h1>
        <p className="text-sm text-gray-500">Cerita yang pernah kamu baca</p>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="bacaan" className="px-5 py-4">
        <TabsList className="w-full">
          <TabsTrigger value="bacaan" className="flex-1">
            <BookOpen className="w-4 h-4 mr-2" />
            Bacaan
          </TabsTrigger>
          <TabsTrigger value="quiz" className="flex-1">
            <span className="mr-2">🎯</span>
            Quiz
          </TabsTrigger>
        </TabsList>

        {/* Bacaan Tab */}
        <TabsContent value="bacaan" className="mt-4">
          {loading ? (
            <div className="space-y-3">
              {[1, 2, 3].map((i) => (
                <div key={i} className="animate-pulse flex gap-3">
                  <div className="w-20 h-20 bg-gray-200 rounded-xl" />
                  <div className="flex-1 space-y-2">
                    <div className="h-4 bg-gray-200 rounded w-3/4" />
                    <div className="h-3 bg-gray-200 rounded w-1/2" />
                  </div>
                </div>
              ))}
            </div>
          ) : progressList.length === 0 ? (
            <div className="text-center py-12">
              <BookOpen className="w-12 h-12 text-gray-300 mx-auto mb-3" />
              <p className="text-gray-500">Belum ada riwayat bacaan</p>
              <p className="text-sm text-gray-400 mt-1">
                Mulai baca cerita favorit kamu!
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {progressList.map((item) => (
                <Card
                  key={item.id}
                  className="overflow-hidden cursor-pointer hover:shadow-md active:scale-[0.99] transition-all"
                  onClick={() => router.push(`/cerita/${item.ceritaId}`)}
                >
                  <div className="flex gap-3 p-3">
                    {/* Thumbnail */}
                    <div className="relative w-20 h-20 rounded-xl overflow-hidden bg-gradient-to-br from-blue-100 to-purple-100 flex-shrink-0">
                      {item.cerita?.thumbnail ? (
                        <Image
                          src={item.cerita.thumbnail}
                          alt={item.cerita.judul || ""}
                          fill
                          className="object-cover"
                        />
                      ) : (
                        <div className="absolute inset-0 flex items-center justify-center">
                          <ImageIcon className="w-8 h-8 text-gray-300" />
                        </div>
                      )}
                    </div>

                    {/* Info */}
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-sm line-clamp-1">
                        {item.cerita?.judul || "Cerita"}
                      </h3>
                      <p className="text-xs text-gray-500 mt-0.5">
                        {item.cerita?.kategori?.icon} {item.cerita?.kategori?.nama}
                      </p>

                      {/* Status */}
                      <div className="mt-2">
                        {item.completed ? (
                          <div className="flex items-center gap-1 text-green-600">
                            <CheckCircle className="w-4 h-4" />
                            <span className="text-xs font-medium">Selesai</span>
                          </div>
                        ) : (
                          <div>
                            <div className="flex items-center gap-1 text-blue-600 mb-1">
                              <Clock className="w-4 h-4" />
                              <span className="text-xs font-medium">
                                Scene {item.lastSceneUrutan}
                              </span>
                            </div>
                            <ProgressBar
                              value={(item.lastSceneUrutan / (item.cerita?.scenes?.length || 1)) * 100}
                              className="h-1"
                            />
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>

        {/* Quiz Tab */}
        <TabsContent value="quiz" className="mt-4">
          {loading ? (
            <div className="space-y-3">
              {[1, 2, 3].map((i) => (
                <div key={i} className="animate-pulse flex gap-3">
                  <div className="w-20 h-20 bg-gray-200 rounded-xl" />
                  <div className="flex-1 space-y-2">
                    <div className="h-4 bg-gray-200 rounded w-3/4" />
                    <div className="h-3 bg-gray-200 rounded w-1/2" />
                  </div>
                </div>
              ))}
            </div>
          ) : quizResults.length === 0 ? (
            <div className="text-center py-12">
              <span className="text-5xl mb-3 block">🎯</span>
              <p className="text-gray-500">Belum ada riwayat quiz</p>
              <p className="text-sm text-gray-400 mt-1">
                Selesaikan cerita dan kerjakan quiz-nya!
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {quizResults.map((item) => {
                const percentage = Math.round((item.score / item.totalQuestions) * 100);
                let scoreColor = "text-yellow-600 bg-yellow-100";
                if (percentage >= 80) scoreColor = "text-green-600 bg-green-100";
                else if (percentage < 50) scoreColor = "text-red-600 bg-red-100";

                return (
                  <Card
                    key={item.id}
                    className="overflow-hidden cursor-pointer hover:shadow-md active:scale-[0.99] transition-all"
                    onClick={() => router.push(`/cerita/${item.ceritaId}`)}
                  >
                    <div className="flex gap-3 p-3">
                      {/* Thumbnail */}
                      <div className="relative w-20 h-20 rounded-xl overflow-hidden bg-gradient-to-br from-blue-100 to-purple-100 flex-shrink-0">
                        {item.cerita?.thumbnail ? (
                          <Image
                            src={item.cerita.thumbnail}
                            alt={item.cerita.judul || ""}
                            fill
                            className="object-cover"
                          />
                        ) : (
                          <div className="absolute inset-0 flex items-center justify-center">
                            <ImageIcon className="w-8 h-8 text-gray-300" />
                          </div>
                        )}
                      </div>

                      {/* Info */}
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-sm line-clamp-1">
                          {item.cerita?.judul || "Cerita"}
                        </h3>
                        <p className="text-xs text-gray-500 mt-0.5">
                          {formatDate(item.createdAt)}
                        </p>

                        {/* Score */}
                        <div className="flex items-center gap-2 mt-2">
                          <span className={`text-xs font-bold px-2 py-1 rounded-full ${scoreColor}`}>
                            {item.score}/{item.totalQuestions}
                          </span>
                          <span className="text-xs text-gray-500">
                            {percentage}% benar
                          </span>
                        </div>
                      </div>
                    </div>
                  </Card>
                );
              })}
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
