// "use client";

// import { useEffect, useState, useCallback, useRef } from "react";
// import { useParams, useRouter } from "next/navigation";
// import Image from "next/image";
// import { ArrowLeft, BookOpen, HelpCircle, ImageIcon, Play } from "lucide-react";
// import { Button } from "@/components/ui/button";
// import { Card, CardContent } from "@/components/ui/card";
// import { Progress } from "@/components/ui/progress";
// import { useToast } from "@/hooks/use-toast";
// import { ceritaService, progressService, quizResultService } from "@/services";
// import { Cerita, Progress as ProgressType, QuizResult } from "@/types";

// export default function CeritaDetailPage() {
//   const params = useParams();
//   const router = useRouter();
//   const { toast } = useToast();
//   const ceritaId = params.id as string;

//   const [loading, setLoading] = useState(true);
//   const [cerita, setCerita] = useState<Cerita | null>(null);
//   const [progress, setProgress] = useState<ProgressType | null>(null);
//   const [quizResult, setQuizResult] = useState<QuizResult | null>(null);

//   const fetchData = useCallback(async () => {
//     setLoading(true);
//     try {
//       const [ceritaData, progressData, quizData] = await Promise.all([
//         ceritaService.getById(ceritaId),
//         progressService.getByceritaId(ceritaId),
//         quizResultService.getByCeritaId(ceritaId),
//       ]);
//       setCerita(ceritaData);
//       setProgress(progressData);
//       setQuizResult(quizData);

//       // Increment view
//       await ceritaService.incrementView(ceritaId);
//     } catch (error) {
//       toast({
//         title: "Error",
//         description: "Gagal memuat cerita",
//         variant: "destructive",
//       });
//       router.push("/home");
//     } finally {
//       setLoading(false);
//     }
//   }, [ceritaId, router, toast]);

//   useEffect(() => {
//     fetchData();
//   }, [fetchData]);

//   if (loading) {
//     return (
//       <div className="min-h-screen animate-pulse">
//         <div className="h-64 bg-gray-200" />
//         <div className="p-5 space-y-4">
//           <div className="h-8 bg-gray-200 rounded w-3/4" />
//           <div className="h-4 bg-gray-200 rounded w-1/2" />
//           <div className="h-20 bg-gray-200 rounded" />
//         </div>
//       </div>
//     );
//   }

//   if (!cerita) return null;

//   const totalScenes = cerita.scenes?.length || 0;
//   const totalQuizzes = cerita.quizzes?.length || 0;
//   const readProgress = progress 
//     ? Math.round((progress.lastSceneUrutan / totalScenes) * 100) 
//     : 0;

//   return (
//     <div className="min-h-screen bg-white">
//       {/* Hero Image */}
//       <div className="relative h-72">
//         {cerita.thumbnail ? (
//           <Image
//             src={cerita.thumbnail}
//             alt={cerita.judul}
//             fill
//             className="object-cover"
//           />
//         ) : (
//           <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center">
//             <ImageIcon className="w-16 h-16 text-white/50" />
//           </div>
//         )}
//         <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

//         {/* Back Button */}
//         <Button
//           variant="ghost"
//           size="icon"
//           className="absolute top-4 left-4 bg-white/20 backdrop-blur-sm text-white hover:bg-white/30"
//           onClick={() => router.push("/home")}
//         >
//           <ArrowLeft className="w-6 h-6" />
//         </Button>

//         {/* Title */}
//         <div className="absolute bottom-4 left-4 right-4 text-white">
//           <span className="inline-block bg-white/20 backdrop-blur-sm text-xs px-3 py-1 rounded-full mb-2">
//             {cerita.kategori?.icon} {cerita.kategori?.nama}
//           </span>
//           <h1 className="text-2xl font-bold">{cerita.judul}</h1>
//         </div>
//       </div>

//       {/* Content */}
//       <div className="p-5 space-y-5">
//         {/* Description */}
//         <p className="text-gray-600">
//           {cerita.deskripsi || "Tidak ada deskripsi"}
//         </p>

//         {/* Stats */}
//         <div className="flex gap-4">
//           <div className="flex items-center gap-2 text-gray-500">
//             <BookOpen className="w-5 h-5" />
//             <span className="text-sm">{totalScenes} Scene</span>
//           </div>
//           <div className="flex items-center gap-2 text-gray-500">
//             <HelpCircle className="w-5 h-5" />
//             <span className="text-sm">{totalQuizzes} Quiz</span>
//           </div>
//         </div>

//         {/* Progress Card */}
//         {progress && !progress.completed && (
//           <Card className="bg-gradient-to-r from-blue-50 to-purple-50 border-0">
//             <CardContent className="p-4">
//               <div className="flex items-center justify-between mb-2">
//                 <span className="text-sm font-medium">Progress Bacaan</span>
//                 <span className="text-sm text-gray-500">{readProgress}%</span>
//               </div>
//               <Progress value={readProgress} className="h-2" />
//               <p className="text-xs text-gray-500 mt-2">
//                 Scene {progress.lastSceneUrutan} dari {totalScenes}
//               </p>
//             </CardContent>
//           </Card>
//         )}

//         {/* Completed Card */}
//         {progress?.completed && (
//           <Card className="bg-gradient-to-r from-green-50 to-emerald-50 border-green-200">
//             <CardContent className="p-4">
//               <div className="flex items-center gap-3">
//                 <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
//                   <span className="text-xl">✅</span>
//                 </div>
//                 <div>
//                   <p className="font-medium text-green-800">Cerita Selesai Dibaca!</p>
//                   <p className="text-sm text-green-600">
//                     {quizResult 
//                       ? `Skor Quiz: ${quizResult.score}/${quizResult.totalQuestions}` 
//                       : "Kerjakan quiz untuk menguji pemahamanmu"}
//                   </p>
//                 </div>
//               </div>
//             </CardContent>
//           </Card>
//         )}

//         {/* Actions */}
//         <div className="space-y-3 pt-2">
//           <Button
//             className="w-full"
//             size="lg"
//             onClick={() => router.push(`/cerita/${ceritaId}/baca`)}
//           >
//             <Play className="mr-2 w-5 h-5" />
//             {progress && !progress.completed 
//               ? "Lanjutkan Membaca" 
//               : progress?.completed 
//                 ? "Baca Ulang"
//                 : "Mulai Membaca"}
//           </Button>

//           {totalQuizzes > 0 && (
//             <Button
//               variant="outline"
//               className="w-full"
//               size="lg"
//               onClick={() => router.push(`/cerita/${ceritaId}/quiz`)}
//               disabled={!progress?.completed && totalScenes > 0}
//             >
//               <HelpCircle className="mr-2 w-5 h-5" />
//               {quizResult ? "Kerjakan Quiz Lagi" : "Kerjakan Quiz"}
//             </Button>
//           )}
//         </div>

//         {totalQuizzes > 0 && !progress?.completed && totalScenes > 0 && (
//           <p className="text-center text-sm text-gray-500">
//             Selesaikan membaca cerita untuk membuka quiz
//           </p>
//         )}
//       </div>
//     </div>
//   );
// }
"use client";

import { useEffect, useState, useCallback, useRef } from "react";
import { useParams, useRouter } from "next/navigation";
import Image from "next/image";
import { ArrowLeft, BookOpen, HelpCircle, ImageIcon, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { useToast } from "@/hooks/use-toast";
import { ceritaService, progressService, quizResultService } from "@/services";
import { Cerita, Progress as ProgressType, QuizResult } from "@/types";

export default function CeritaDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { toast } = useToast();
  const ceritaId = params.id as string;

  const [loading, setLoading] = useState(true);
  const [cerita, setCerita] = useState<Cerita | null>(null);
  const [progress, setProgress] = useState<ProgressType | null>(null);
  const [quizResult, setQuizResult] = useState<QuizResult | null>(null);

  // Flag to prevent double view count
  const viewCounted = useRef(false);

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const [ceritaData, progressData, quizData] = await Promise.all([
        ceritaService.getById(ceritaId),
        progressService.getByceritaId(ceritaId),
        quizResultService.getByCeritaId(ceritaId),
      ]);
      setCerita(ceritaData);
      setProgress(progressData);
      setQuizResult(quizData);
    } catch (error) {
      toast({
        title: "Error",
        description: "Gagal memuat cerita",
        variant: "destructive",
      });
      router.push("/home");
    } finally {
      setLoading(false);
    }
  }, [ceritaId, router, toast]);

  // Fetch data
  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // Increment view - ONLY ONCE
  useEffect(() => {
    if (!viewCounted.current && ceritaId) {
      viewCounted.current = true;
      ceritaService.incrementView(ceritaId);
    }
  }, [ceritaId]);

  if (loading) {
    return (
      <div className="min-h-screen animate-pulse">
        <div className="h-64 bg-gray-200" />
        <div className="p-5 space-y-4">
          <div className="h-8 bg-gray-200 rounded w-3/4" />
          <div className="h-4 bg-gray-200 rounded w-1/2" />
          <div className="h-20 bg-gray-200 rounded" />
        </div>
      </div>
    );
  }

  if (!cerita) return null;

  const totalScenes = cerita.scenes?.length || 0;
  const totalQuizzes = cerita.quizzes?.length || 0;
  const readProgress = progress 
    ? Math.round((progress.lastSceneUrutan / totalScenes) * 100) 
    : 0;

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Image */}
      <div className="relative h-72">
        {cerita.thumbnail ? (
          <Image
            src={cerita.thumbnail}
            alt={cerita.judul}
            fill
            className="object-cover"
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center">
            <ImageIcon className="w-16 h-16 text-white/50" />
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

        {/* Back Button */}
        <Button
          variant="ghost"
          size="icon"
          className="absolute top-4 left-4 bg-white/20 backdrop-blur-sm text-white hover:bg-white/30"
          onClick={() => router.push("/home")}
        >
          <ArrowLeft className="w-6 h-6" />
        </Button>

        {/* Title */}
        <div className="absolute bottom-4 left-4 right-4 text-white">
          <span className="inline-block bg-white/20 backdrop-blur-sm text-xs px-3 py-1 rounded-full mb-2">
            {cerita.kategori?.icon} {cerita.kategori?.nama}
          </span>
          <h1 className="text-2xl font-bold">{cerita.judul}</h1>
        </div>
      </div>

      {/* Content */}
      <div className="p-5 space-y-5">
        {/* Description */}
        <p className="text-gray-600">
          {cerita.deskripsi || "Tidak ada deskripsi"}
        </p>

        {/* Stats */}
        <div className="flex gap-4">
          <div className="flex items-center gap-2 text-gray-500">
            <BookOpen className="w-5 h-5" />
            <span className="text-sm">{totalScenes} Scene</span>
          </div>
          <div className="flex items-center gap-2 text-gray-500">
            <HelpCircle className="w-5 h-5" />
            <span className="text-sm">{totalQuizzes} Quiz</span>
          </div>
        </div>

        {/* Progress Card */}
        {progress && !progress.completed && (
          <Card className="bg-gradient-to-r from-blue-50 to-purple-50 border-0">
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium">Progress Bacaan</span>
                <span className="text-sm text-gray-500">{readProgress}%</span>
              </div>
              <Progress value={readProgress} className="h-2" />
              <p className="text-xs text-gray-500 mt-2">
                Scene {progress.lastSceneUrutan} dari {totalScenes}
              </p>
            </CardContent>
          </Card>
        )}

        {/* Completed Card */}
        {progress?.completed && (
          <Card className="bg-gradient-to-r from-green-50 to-emerald-50 border-green-200">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                  <span className="text-xl">✅</span>
                </div>
                <div>
                  <p className="font-medium text-green-800">Cerita Selesai Dibaca!</p>
                  <p className="text-sm text-green-600">
                    {quizResult 
                      ? `Skor Quiz: ${quizResult.score}/${quizResult.totalQuestions}` 
                      : "Kerjakan quiz untuk menguji pemahamanmu"}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Actions */}
        <div className="space-y-3 pt-2">
          <Button
            className="w-full"
            size="lg"
            onClick={() => router.push(`/cerita/${ceritaId}/baca`)}
          >
            <Play className="mr-2 w-5 h-5" />
            {progress && !progress.completed 
              ? "Lanjutkan Membaca" 
              : progress?.completed 
                ? "Baca Ulang"
                : "Mulai Membaca"}
          </Button>

          {totalQuizzes > 0 && (
            <Button
              variant="outline"
              className="w-full"
              size="lg"
              onClick={() => router.push(`/cerita/${ceritaId}/quiz`)}
              disabled={!progress?.completed && totalScenes > 0}
            >
              <HelpCircle className="mr-2 w-5 h-5" />
              {quizResult ? "Kerjakan Quiz Lagi" : "Kerjakan Quiz"}
            </Button>
          )}
        </div>

        {totalQuizzes > 0 && !progress?.completed && totalScenes > 0 && (
          <p className="text-center text-sm text-gray-500">
            Selesaikan membaca cerita untuk membuka quiz
          </p>
        )}
      </div>
    </div>
  );
}