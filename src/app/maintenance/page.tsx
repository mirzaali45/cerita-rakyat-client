"use client";

import { Wrench, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function MaintenancePage() {
  const handleRefresh = () => {
    window.location.reload();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 flex flex-col items-center justify-center p-6 text-white text-center">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-20 h-20 bg-white/10 rounded-full blur-xl" />
        <div className="absolute top-40 right-20 w-32 h-32 bg-white/10 rounded-full blur-xl" />
        <div className="absolute bottom-40 left-20 w-24 h-24 bg-white/10 rounded-full blur-xl" />
        <div className="absolute bottom-20 right-10 w-16 h-16 bg-white/10 rounded-full blur-xl" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center">
        {/* Icon */}
        <div className="w-24 h-24 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center mb-6">
          <Wrench className="w-12 h-12 animate-pulse" />
        </div>

        {/* Title */}
        <h1 className="text-3xl font-bold mb-3">Sedang Maintenance</h1>
        
        {/* Description */}
        <p className="text-white/80 max-w-md mb-8">
          Aplikasi sedang dalam perbaikan untuk memberikan pengalaman yang lebih baik. 
          Silakan kembali beberapa saat lagi.
        </p>

        {/* Refresh Button */}
        <Button
          onClick={handleRefresh}
          className="bg-white/20 backdrop-blur-sm border-2 border-white/30 hover:bg-white/30"
          size="lg"
        >
          <RefreshCw className="w-5 h-5 mr-2" />
          Coba Lagi
        </Button>

        {/* Decorative dots */}
        <div className="flex gap-2 mt-8">
          <div className="w-3 h-3 bg-white/50 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
          <div className="w-3 h-3 bg-white/50 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
          <div className="w-3 h-3 bg-white/50 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
        </div>

        {/* Footer */}
        <p className="text-xs text-white/60 mt-12">
          Terima kasih atas kesabaran Anda 🙏
        </p>
      </div>
    </div>
  );
}