"use client";

import { useEffect, useState, useCallback } from "react";
import { useParams, useRouter } from "next/navigation";
import Image from "next/image";
import { ArrowLeft, ChevronLeft, ChevronRight, Play, Pause, ImageIcon, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { useToast } from "@/hooks/use-toast";
import { ceritaService, progressService } from "@/services";
import { Cerita, Scene } from "@/types";

export default function BacaPage() {
  const params = useParams();
  const router = useRouter();
  const { toast } = useToast();
  const ceritaId = params.id as string;

  const [loading, setLoading] = useState(true);
  const [cerita, setCerita] = useState<Cerita | null>(null);
  const [scenes, setScenes] = useState<Scene[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [audio, setAudio] = useState<HTMLAudioElement | null>(null);

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const [ceritaData, progressData] = await Promise.all([
        ceritaService.getById(ceritaId),
        progressService.getByceritaId(ceritaId),
      ]);

      setCerita(ceritaData);
      setScenes(ceritaData.scenes || []);

      // Resume from last position
      if (progressData && !progressData.completed && progressData.lastSceneUrutan > 0) {
        const resumeIndex = ceritaData.scenes?.findIndex(
          (s) => s.urutan === progressData.lastSceneUrutan
        ) || 0;
        setCurrentIndex(resumeIndex);
      }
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

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // Cleanup audio on unmount
  useEffect(() => {
    return () => {
      if (audio) {
        audio.pause();
        audio.src = "";
      }
    };
  }, [audio]);

  const currentScene = scenes[currentIndex];
  const progress = scenes.length > 0 ? ((currentIndex + 1) / scenes.length) * 100 : 0;
  const isLastScene = currentIndex === scenes.length - 1;

  const playAudio = (url: string) => {
    if (audio) {
      audio.pause();
    }
    const newAudio = new Audio(url);
    newAudio.play();
    newAudio.onended = () => setIsPlaying(false);
    setAudio(newAudio);
    setIsPlaying(true);
  };

  const pauseAudio = () => {
    if (audio) {
      audio.pause();
      setIsPlaying(false);
    }
  };

  const saveProgress = async (sceneUrutan: number, completed: boolean = false) => {
    try {
      await progressService.update(ceritaId, sceneUrutan, completed);
    } catch (error) {
      console.error("Failed to save progress:", error);
    }
  };

  const handleNext = async () => {
    pauseAudio();
    
    if (isLastScene) {
      // Complete reading
      await saveProgress(scenes[currentIndex].urutan, true);
      
      toast({
        title: "🎉 Selesai!",
        description: "Kamu telah menyelesaikan cerita ini",
        variant: "success",
      });

      // Go to quiz or back to detail
      if (cerita?.quizzes && cerita.quizzes.length > 0) {
        router.push(`/cerita/${ceritaId}/quiz`);
      } else {
        router.push(`/cerita/${ceritaId}`);
      }
    } else {
      const nextIndex = currentIndex + 1;
      setCurrentIndex(nextIndex);
      await saveProgress(scenes[nextIndex].urutan);
    }
  };

  const handlePrev = () => {
    pauseAudio();
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const handleClose = async () => {
    pauseAudio();
    // Save current progress before leaving
    if (currentScene) {
      await saveProgress(currentScene.urutan);
    }
    router.push(`/cerita/${ceritaId}`);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-white animate-pulse">
        <div className="h-12 bg-gray-100" />
        <div className="h-64 bg-gray-200" />
        <div className="p-5 space-y-4">
          <div className="h-4 bg-gray-200 rounded w-full" />
          <div className="h-4 bg-gray-200 rounded w-3/4" />
        </div>
      </div>
    );
  }

  if (!cerita || scenes.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-500">Tidak ada scene untuk ditampilkan</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-white border-b px-4 py-3 safe-top">
        <div className="flex items-center justify-between mb-2">
          <Button variant="ghost" size="icon" onClick={handleClose}>
            <X className="w-6 h-6" />
          </Button>
          <h1 className="font-semibold text-sm truncate max-w-[200px]">
            {cerita.judul}
          </h1>
          <span className="text-sm text-gray-500">
            {currentIndex + 1}/{scenes.length}
          </span>
        </div>
        <Progress value={progress} className="h-1" />
      </div>

      {/* Scene Image */}
      <div className="relative aspect-video bg-gray-100">
        {currentScene?.gambar ? (
          <Image
            src={currentScene.gambar}
            alt={`Scene ${currentScene.urutan}`}
            fill
            className="object-cover"
            priority
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-blue-100 to-purple-100">
            <ImageIcon className="w-16 h-16 text-gray-300" />
          </div>
        )}
      </div>

      {/* Scene Text */}
      <div className="flex-1 p-5 overflow-y-auto">
        <p className="text-lg leading-relaxed text-gray-800">
          {currentScene?.teks}
        </p>
      </div>

      {/* Audio Player */}
      {currentScene?.audio && (
        <div className="px-5 pb-3">
          <Button
            variant="outline"
            className="w-full"
            onClick={() =>
              isPlaying ? pauseAudio() : playAudio(currentScene.audio!)
            }
          >
            {isPlaying ? (
              <>
                <Pause className="mr-2 w-5 h-5" /> Pause Narasi
              </>
            ) : (
              <>
                <Play className="mr-2 w-5 h-5" /> Dengarkan Narasi
              </>
            )}
          </Button>
        </div>
      )}

      {/* Navigation */}
      <div className="p-5 pt-2 flex gap-3 border-t safe-bottom">
        <Button
          variant="outline"
          className="flex-1"
          onClick={handlePrev}
          disabled={currentIndex === 0}
        >
          <ChevronLeft className="w-5 h-5 mr-1" />
          Sebelumnya
        </Button>
        <Button className="flex-1" onClick={handleNext}>
          {isLastScene ? (
            cerita.quizzes && cerita.quizzes.length > 0 ? (
              "Mulai Quiz"
            ) : (
              "Selesai"
            )
          ) : (
            <>
              Selanjutnya
              <ChevronRight className="w-5 h-5 ml-1" />
            </>
          )}
        </Button>
      </div>
    </div>
  );
}
