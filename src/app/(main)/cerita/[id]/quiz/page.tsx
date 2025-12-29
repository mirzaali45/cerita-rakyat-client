// "use client";

// import { useEffect, useState, useCallback } from "react";
// import { useParams, useRouter } from "next/navigation";
// import { X, CheckCircle, XCircle, Trophy } from "lucide-react";
// import { Button } from "@/components/ui/button";
// import { Card, CardContent } from "@/components/ui/card";
// import { Progress } from "@/components/ui/progress";
// import { useToast } from "@/hooks/use-toast";
// import { ceritaService, quizResultService } from "@/services";
// import { Cerita, Quiz } from "@/types";
// import { cn } from "@/lib/utils";

// export default function QuizPage() {
//   const params = useParams();
//   const router = useRouter();
//   const { toast } = useToast();
//   const ceritaId = params.id as string;

//   const [loading, setLoading] = useState(true);
//   const [cerita, setCerita] = useState<Cerita | null>(null);
//   const [quizzes, setQuizzes] = useState<Quiz[]>([]);
//   const [currentIndex, setCurrentIndex] = useState(0);
//   const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
//   const [showAnswer, setShowAnswer] = useState(false);
//   const [score, setScore] = useState(0);
//   const [isFinished, setIsFinished] = useState(false);
//   const [saving, setSaving] = useState(false);

//   const fetchData = useCallback(async () => {
//     setLoading(true);
//     try {
//       const ceritaData = await ceritaService.getById(ceritaId);
//       setCerita(ceritaData);
//       setQuizzes(ceritaData.quizzes || []);
//     } catch (error) {
//       toast({
//         title: "Error",
//         description: "Gagal memuat quiz",
//         variant: "destructive",
//       });
//       router.push(`/cerita/${ceritaId}`);
//     } finally {
//       setLoading(false);
//     }
//   }, [ceritaId, router, toast]);

//   useEffect(() => {
//     fetchData();
//   }, [fetchData]);

//   const currentQuiz = quizzes[currentIndex];
//   const progress = quizzes.length > 0 ? ((currentIndex + 1) / quizzes.length) * 100 : 0;

//   const handleSelectAnswer = (pilihanId: string) => {
//     if (showAnswer) return;
//     setSelectedAnswer(pilihanId);
//   };

//   const handleSubmitAnswer = () => {
//     if (!selectedAnswer || !currentQuiz) return;

//     setShowAnswer(true);
//     const isCorrect = currentQuiz.pilihan.find(
//       (p) => p.id === selectedAnswer
//     )?.isBenar;
//     if (isCorrect) {
//       setScore(score + 1);
//     }
//   };

//   const handleNext = async () => {
//     if (currentIndex < quizzes.length - 1) {
//       setCurrentIndex(currentIndex + 1);
//       setSelectedAnswer(null);
//       setShowAnswer(false);
//     } else {
//       // Finish quiz
//       setIsFinished(true);
//       setSaving(true);
      
//       try {
//         await quizResultService.submit(ceritaId, score + (currentQuiz.pilihan.find(p => p.id === selectedAnswer)?.isBenar ? 1 : 0), quizzes.length);
//         toast({
//           title: "🎉 Quiz Selesai!",
//           description: "Hasil quiz berhasil disimpan",
//           variant: "success",
//         });
//       } catch (error) {
//         toast({
//           title: "Error",
//           description: "Gagal menyimpan hasil quiz",
//           variant: "destructive",
//         });
//       } finally {
//         setSaving(false);
//       }
//     }
//   };

//   const handleClose = () => {
//     router.push(`/cerita/${ceritaId}`);
//   };

//   const getFinalScore = () => {
//     return score + (showAnswer && currentQuiz?.pilihan.find(p => p.id === selectedAnswer)?.isBenar ? 1 : 0);
//   };

//   const getScoreMessage = () => {
//     const finalScore = getFinalScore();
//     const percentage = (finalScore / quizzes.length) * 100;
    
//     if (percentage === 100) return { emoji: "🌟", text: "Sempurna! Luar biasa!" };
//     if (percentage >= 80) return { emoji: "🎉", text: "Hebat! Kamu sangat memahami cerita ini!" };
//     if (percentage >= 60) return { emoji: "👍", text: "Bagus! Terus tingkatkan!" };
//     if (percentage >= 40) return { emoji: "💪", text: "Cukup baik! Coba baca lagi ceritanya!" };
//     return { emoji: "📖", text: "Yuk baca ulang ceritanya!" };
//   };

//   if (loading) {
//     return (
//       <div className="min-h-screen bg-white animate-pulse">
//         <div className="h-14 bg-gray-100" />
//         <div className="p-5 space-y-4">
//           <div className="h-8 bg-gray-200 rounded" />
//           <div className="h-32 bg-gray-200 rounded-2xl" />
//           <div className="space-y-2">
//             {[1, 2, 3, 4].map((i) => (
//               <div key={i} className="h-14 bg-gray-200 rounded-xl" />
//             ))}
//           </div>
//         </div>
//       </div>
//     );
//   }

//   if (quizzes.length === 0) {
//     return (
//       <div className="min-h-screen flex items-center justify-center">
//         <p className="text-gray-500">Tidak ada quiz untuk cerita ini</p>
//       </div>
//     );
//   }

//   // Result Screen
//   if (isFinished) {
//     const scoreMsg = getScoreMessage();
//     const finalScore = getFinalScore();
    
//     return (
//       <div className="min-h-screen bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 flex flex-col items-center justify-center p-6 text-white">
//         <div className="w-24 h-24 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center mb-6">
//           <Trophy className="w-12 h-12" />
//         </div>

//         <h1 className="text-3xl font-bold mb-2">Quiz Selesai!</h1>
//         <p className="text-white/80 mb-8">{cerita?.judul}</p>

//         <Card className="w-full max-w-sm bg-white/95 mb-6">
//           <CardContent className="p-6 text-center">
//             <span className="text-5xl mb-2 block">{scoreMsg.emoji}</span>
//             <p className="text-4xl font-bold text-gray-800 mb-1">
//               {finalScore}/{quizzes.length}
//             </p>
//             <p className="text-gray-600">{scoreMsg.text}</p>
//           </CardContent>
//         </Card>

//         <div className="w-full max-w-sm space-y-3">
//           <Button
//             className="w-full bg-white text-purple-600 hover:bg-white/90"
//             size="lg"
//             onClick={() => router.push("/home")}
//           >
//             Kembali ke Beranda
//           </Button>
//           <Button
//             variant="outline"
//             className="w-full border-white/30 text-white hover:bg-white/20"
//             size="lg"
//             onClick={() => {
//               setCurrentIndex(0);
//               setSelectedAnswer(null);
//               setShowAnswer(false);
//               setScore(0);
//               setIsFinished(false);
//             }}
//           >
//             Coba Lagi
//           </Button>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-gray-50 flex flex-col">
//       {/* Header */}
//       <div className="sticky top-0 z-10 bg-white border-b px-4 py-3 safe-top">
//         <div className="flex items-center justify-between mb-2">
//           <Button variant="ghost" size="icon" onClick={handleClose}>
//             <X className="w-6 h-6" />
//           </Button>
//           <h1 className="font-semibold">Quiz</h1>
//           <span className="text-sm text-gray-500">
//             {currentIndex + 1}/{quizzes.length}
//           </span>
//         </div>
//         <Progress value={progress} className="h-1" />
//       </div>

//       {/* Question */}
//       <div className="flex-1 p-5">
//         <Card className="mb-6">
//           <CardContent className="p-5">
//             <p className="text-lg font-medium text-gray-800">
//               {currentQuiz?.pertanyaan}
//             </p>
//           </CardContent>
//         </Card>

//         {/* Options */}
//         <div className="space-y-3">
//           {currentQuiz?.pilihan.map((pilihan, index) => {
//             const isSelected = selectedAnswer === pilihan.id;
//             const isCorrect = pilihan.isBenar;

//             let bgColor = "bg-white hover:bg-gray-50 border-gray-200";
//             if (showAnswer) {
//               if (isCorrect) {
//                 bgColor = "bg-green-50 border-green-500";
//               } else if (isSelected && !isCorrect) {
//                 bgColor = "bg-red-50 border-red-500";
//               }
//             } else if (isSelected) {
//               bgColor = "bg-primary/5 border-primary";
//             }

//             return (
//               <button
//                 key={pilihan.id}
//                 className={cn(
//                   "w-full p-4 rounded-xl border-2 text-left transition-all active:scale-[0.98]",
//                   bgColor
//                 )}
//                 onClick={() => handleSelectAnswer(pilihan.id)}
//                 disabled={showAnswer}
//               >
//                 <div className="flex items-center gap-3">
//                   <span className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-sm font-medium flex-shrink-0">
//                     {String.fromCharCode(65 + index)}
//                   </span>
//                   <span className="flex-1">{pilihan.teks}</span>
//                   {showAnswer && isCorrect && (
//                     <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0" />
//                   )}
//                   {showAnswer && isSelected && !isCorrect && (
//                     <XCircle className="w-6 h-6 text-red-600 flex-shrink-0" />
//                   )}
//                 </div>
//               </button>
//             );
//           })}
//         </div>
//       </div>

//       {/* Action Button */}
//       <div className="p-5 pt-0 safe-bottom">
//         {!showAnswer ? (
//           <Button
//             className="w-full"
//             size="lg"
//             onClick={handleSubmitAnswer}
//             disabled={!selectedAnswer}
//           >
//             Jawab
//           </Button>
//         ) : (
//           <Button
//             className="w-full"
//             size="lg"
//             onClick={handleNext}
//             disabled={saving}
//           >
//             {currentIndex === quizzes.length - 1 ? "Lihat Hasil" : "Lanjut"}
//           </Button>
//         )}
//       </div>
//     </div>
//   );
// }
"use client";

import { useEffect, useState, useCallback } from "react";
import { useParams, useRouter } from "next/navigation";
import { X, CheckCircle, XCircle, Trophy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { useToast } from "@/hooks/use-toast";
import { ceritaService, quizResultService } from "@/services";
import { Cerita, Quiz } from "@/types";
import { cn } from "@/lib/utils";

export default function QuizPage() {
  const params = useParams();
  const router = useRouter();
  const { toast } = useToast();
  const ceritaId = params.id as string;

  const [loading, setLoading] = useState(true);
  const [cerita, setCerita] = useState<Cerita | null>(null);
  const [quizzes, setQuizzes] = useState<Quiz[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [showAnswer, setShowAnswer] = useState(false);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const [saving, setSaving] = useState(false);
  const [finalScore, setFinalScore] = useState(0); // ← Tambah state untuk final score

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const ceritaData = await ceritaService.getById(ceritaId);
      setCerita(ceritaData);
      setQuizzes(ceritaData.quizzes || []);
    } catch (error) {
      toast({
        title: "Error",
        description: "Gagal memuat quiz",
        variant: "destructive",
      });
      router.push(`/cerita/${ceritaId}`);
    } finally {
      setLoading(false);
    }
  }, [ceritaId, router, toast]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const currentQuiz = quizzes[currentIndex];
  const progress = quizzes.length > 0 ? ((currentIndex + 1) / quizzes.length) * 100 : 0;

  const handleSelectAnswer = (pilihanId: string) => {
    if (showAnswer) return;
    setSelectedAnswer(pilihanId);
  };

  const handleSubmitAnswer = () => {
    if (!selectedAnswer || !currentQuiz) return;

    setShowAnswer(true);
    const isCorrect = currentQuiz.pilihan.find(
      (p) => p.id === selectedAnswer
    )?.isBenar;
    
    if (isCorrect) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = async () => {
    if (currentIndex < quizzes.length - 1) {
      // Lanjut ke soal berikutnya
      setCurrentIndex(currentIndex + 1);
      setSelectedAnswer(null);
      setShowAnswer(false);
    } else {
      // Soal terakhir - hitung final score
      const isLastCorrect = currentQuiz.pilihan.find(
        (p) => p.id === selectedAnswer
      )?.isBenar;
      
      // Hitung total score (score sudah ter-update di handleSubmitAnswer)
      // Karena setState async, kita hitung manual untuk submit
      const calculatedFinalScore = score + (isLastCorrect ? 1 : 0);
      
      // Tapi karena handleSubmitAnswer sudah dipanggil duluan dan setState sudah selesai
      // saat user klik tombol "Lihat Hasil", kita pakai nilai score yang sudah terupdate
      // Masalah: setState bisa jadi belum selesai, jadi kita pakai calculation manual
      
      // Sebenarnya score sudah benar karena handleSubmitAnswer dipanggil saat klik "Jawab"
      // dan handleNext dipanggil saat klik "Lihat Hasil" (berbeda event)
      // Jadi score sudah ter-update
      
      setFinalScore(score); // score sudah ter-update dari handleSubmitAnswer
      setIsFinished(true);
      setSaving(true);
      
      try {
        // Gunakan score langsung, JANGAN tambah lagi
        await quizResultService.submit(ceritaId, score, quizzes.length);
        toast({
          title: "🎉 Quiz Selesai!",
          description: "Hasil quiz berhasil disimpan",
          variant: "success",
        });
      } catch (error) {
        toast({
          title: "Error",
          description: "Gagal menyimpan hasil quiz",
          variant: "destructive",
        });
      } finally {
        setSaving(false);
      }
    }
  };

  const handleClose = () => {
    router.push(`/cerita/${ceritaId}`);
  };

  const getScoreMessage = (scoreValue: number) => {
    const percentage = (scoreValue / quizzes.length) * 100;
    
    if (percentage === 100) return { emoji: "🌟", text: "Sempurna! Luar biasa!" };
    if (percentage >= 80) return { emoji: "🎉", text: "Hebat! Kamu sangat memahami cerita ini!" };
    if (percentage >= 60) return { emoji: "👍", text: "Bagus! Terus tingkatkan!" };
    if (percentage >= 40) return { emoji: "💪", text: "Cukup baik! Coba baca lagi ceritanya!" };
    return { emoji: "📖", text: "Yuk baca ulang ceritanya!" };
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-white animate-pulse">
        <div className="h-14 bg-gray-100" />
        <div className="p-5 space-y-4">
          <div className="h-8 bg-gray-200 rounded" />
          <div className="h-32 bg-gray-200 rounded-2xl" />
          <div className="space-y-2">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-14 bg-gray-200 rounded-xl" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (quizzes.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-500">Tidak ada quiz untuk cerita ini</p>
      </div>
    );
  }

  // Result Screen
  if (isFinished) {
    const scoreMsg = getScoreMessage(finalScore);
    
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 flex flex-col items-center justify-center p-6 text-white">
        <div className="w-24 h-24 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center mb-6">
          <Trophy className="w-12 h-12" />
        </div>

        <h1 className="text-3xl font-bold mb-2">Quiz Selesai!</h1>
        <p className="text-white/80 mb-8">{cerita?.judul}</p>

        <Card className="w-full max-w-sm bg-white/95 mb-6">
          <CardContent className="p-6 text-center">
            <span className="text-5xl mb-2 block">{scoreMsg.emoji}</span>
            <p className="text-4xl font-bold text-gray-800 mb-1">
              {finalScore}/{quizzes.length}
            </p>
            <p className="text-gray-600">{scoreMsg.text}</p>
          </CardContent>
        </Card>

        <div className="w-full max-w-sm space-y-3">
          <Button
            className="w-full bg-white text-purple-600 hover:bg-white/90"
            size="lg"
            onClick={() => router.push("/home")}
          >
            Kembali ke Beranda
          </Button>
          <Button
            variant="outline"
            className="w-full border-white/30 text-white hover:bg-white/20"
            size="lg"
            onClick={() => {
              setCurrentIndex(0);
              setSelectedAnswer(null);
              setShowAnswer(false);
              setScore(0);
              setFinalScore(0);
              setIsFinished(false);
            }}
          >
            Coba Lagi
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-white border-b px-4 py-3 safe-top">
        <div className="flex items-center justify-between mb-2">
          <Button variant="ghost" size="icon" onClick={handleClose}>
            <X className="w-6 h-6" />
          </Button>
          <h1 className="font-semibold">Quiz</h1>
          <span className="text-sm text-gray-500">
            {currentIndex + 1}/{quizzes.length}
          </span>
        </div>
        <Progress value={progress} className="h-1" />
      </div>

      {/* Question */}
      <div className="flex-1 p-5">
        <Card className="mb-6">
          <CardContent className="p-5">
            <p className="text-lg font-medium text-gray-800">
              {currentQuiz?.pertanyaan}
            </p>
          </CardContent>
        </Card>

        {/* Options */}
        <div className="space-y-3">
          {currentQuiz?.pilihan.map((pilihan, index) => {
            const isSelected = selectedAnswer === pilihan.id;
            const isCorrect = pilihan.isBenar;

            let bgColor = "bg-white hover:bg-gray-50 border-gray-200";
            if (showAnswer) {
              if (isCorrect) {
                bgColor = "bg-green-50 border-green-500";
              } else if (isSelected && !isCorrect) {
                bgColor = "bg-red-50 border-red-500";
              }
            } else if (isSelected) {
              bgColor = "bg-primary/5 border-primary";
            }

            return (
              <button
                key={pilihan.id}
                className={cn(
                  "w-full p-4 rounded-xl border-2 text-left transition-all active:scale-[0.98]",
                  bgColor
                )}
                onClick={() => handleSelectAnswer(pilihan.id)}
                disabled={showAnswer}
              >
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-sm font-medium flex-shrink-0">
                    {String.fromCharCode(65 + index)}
                  </span>
                  <span className="flex-1">{pilihan.teks}</span>
                  {showAnswer && isCorrect && (
                    <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0" />
                  )}
                  {showAnswer && isSelected && !isCorrect && (
                    <XCircle className="w-6 h-6 text-red-600 flex-shrink-0" />
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Action Button */}
      <div className="p-5 pt-0 safe-bottom">
        {!showAnswer ? (
          <Button
            className="w-full"
            size="lg"
            onClick={handleSubmitAnswer}
            disabled={!selectedAnswer}
          >
            Jawab
          </Button>
        ) : (
          <Button
            className="w-full"
            size="lg"
            onClick={handleNext}
            disabled={saving}
          >
            {currentIndex === quizzes.length - 1 ? "Lihat Hasil" : "Lanjut"}
          </Button>
        )}
      </div>
    </div>
  );
}