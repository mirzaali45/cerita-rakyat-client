"use client";

import { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Search, BookOpen, ImageIcon } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { ceritaService, kategoriService } from "@/services";
import { Cerita, Kategori, User } from "@/types";
import { cn } from "@/lib/utils";

export default function HomePage() {
  const router = useRouter();
  const { toast } = useToast();
  const [user, setUser] = useState<User | null>(null);
  const [cerita, setCerita] = useState<Cerita[]>([]);
  const [kategori, setKategori] = useState<Kategori[]>([]);
  const [selectedKategori, setSelectedKategori] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  const fetchData = useCallback(async () => {
    try {
      const [ceritaData, kategoriData] = await Promise.all([
        ceritaService.getAll({ 
          kategoriId: selectedKategori || undefined,
          search: search || undefined 
        }),
        kategoriService.getAll(),
      ]);
      setCerita(ceritaData);
      setKategori(kategoriData);
    } catch (error) {
      toast({
        title: "Error",
        description: "Gagal memuat data",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  }, [selectedKategori, search, toast]);

  useEffect(() => {
    // Get user from localStorage
    const userData = localStorage.getItem("user");
    if (userData) {
      setUser(JSON.parse(userData));
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    fetchData();
  };

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 px-5 pt-12 pb-6 rounded-b-3xl">
        <div className="flex items-center justify-between mb-6">
          <div>
            <p className="text-white/80 text-sm">Selamat datang,</p>
            <h1 className="text-white text-xl font-bold">{user?.nama || "Pembaca"} 👋</h1>
          </div>
          <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
            {user?.avatar ? (
              <Image
                src={user.avatar}
                alt={user.nama}
                width={48}
                height={48}
                className="rounded-full"
              />
            ) : (
              <span className="text-2xl">{user?.nama?.charAt(0).toUpperCase() || "?"}</span>
            )}
          </div>
        </div>

        {/* Search */}
        <form onSubmit={handleSearch} className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <Input
            type="text"
            placeholder="Cari cerita..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-12 bg-white border-0 shadow-lg"
          />
        </form>
      </div>

      {/* Content */}
      <div className="px-5 py-6">
        {/* Kategori */}
        <div className="mb-6">
          <h2 className="text-lg font-semibold mb-3">Kategori</h2>
          <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2">
            <Button
              variant={selectedKategori === null ? "default" : "outline"}
              size="sm"
              className="flex-shrink-0 rounded-full"
              onClick={() => setSelectedKategori(null)}
            >
              Semua
            </Button>
            {kategori.map((k) => (
              <Button
                key={k.id}
                variant={selectedKategori === k.id ? "default" : "outline"}
                size="sm"
                className="flex-shrink-0 rounded-full"
                onClick={() => setSelectedKategori(k.id)}
              >
                {k.icon} {k.nama}
              </Button>
            ))}
          </div>
        </div>

        {/* Cerita List */}
        <div>
          <h2 className="text-lg font-semibold mb-3">
            {selectedKategori 
              ? kategori.find(k => k.id === selectedKategori)?.nama || "Cerita"
              : "Semua Cerita"}
          </h2>

          {loading ? (
            <div className="grid grid-cols-2 gap-4">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="animate-pulse">
                  <div className="bg-gray-200 aspect-[4/3] rounded-2xl mb-2" />
                  <div className="h-4 bg-gray-200 rounded w-3/4 mb-1" />
                  <div className="h-3 bg-gray-200 rounded w-1/2" />
                </div>
              ))}
            </div>
          ) : cerita.length === 0 ? (
            <div className="text-center py-12">
              <BookOpen className="w-12 h-12 text-gray-300 mx-auto mb-3" />
              <p className="text-gray-500">Tidak ada cerita ditemukan</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-4">
              {cerita.map((item) => (
                <Card
                  key={item.id}
                  className="overflow-hidden cursor-pointer hover:shadow-lg transition-shadow active:scale-[0.98]"
                  onClick={() => router.push(`/cerita/${item.id}`)}
                >
                  <div className="relative aspect-[4/3] bg-gradient-to-br from-blue-100 to-purple-100">
                    {item.thumbnail ? (
                      <Image
                        src={item.thumbnail}
                        alt={item.judul}
                        fill
                        className="object-cover"
                      />
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <ImageIcon className="w-10 h-10 text-gray-300" />
                      </div>
                    )}
                    <div className="absolute bottom-2 left-2">
                      <span className="bg-white/90 backdrop-blur-sm text-xs px-2 py-1 rounded-full">
                        {item.kategori?.icon} {item.kategori?.nama}
                      </span>
                    </div>
                  </div>
                  <div className="p-3">
                    <h3 className="font-semibold text-sm line-clamp-1">{item.judul}</h3>
                    <p className="text-xs text-gray-500 line-clamp-1 mt-1">
                      {item.deskripsi || "Tidak ada deskripsi"}
                    </p>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
