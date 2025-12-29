"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { Home, BookOpen, User } from "lucide-react";
import { cn } from "@/lib/utils";

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    // Check if logged in
    const token = localStorage.getItem("token");
    if (!token) {
      router.push("/login");
    }
  }, [router]);

  // Don't show bottom nav on reading/quiz pages
  const hideBottomNav = pathname.includes("/baca") || pathname.includes("/quiz");

  if (!mounted) {
    return null;
  }

  const navItems = [
    { href: "/home", icon: Home, label: "Beranda" },
    { href: "/riwayat", icon: BookOpen, label: "Riwayat" },
    { href: "/profile", icon: User, label: "Profil" },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Main Content */}
      <main className={cn("flex-1", !hideBottomNav && "pb-20")}>
        {children}
      </main>

      {/* Bottom Navigation */}
      {!hideBottomNav && (
        <nav className="fixed bottom-0 left-0 right-0 bg-white border-t shadow-lg safe-bottom">
          <div className="flex justify-around items-center h-16">
            {navItems.map((item) => {
              const isActive = pathname === item.href || 
                (item.href === "/home" && pathname.startsWith("/cerita") && !pathname.includes("/baca") && !pathname.includes("/quiz"));
              return (
                <button
                  key={item.href}
                  onClick={() => router.push(item.href)}
                  className={cn(
                    "flex flex-col items-center justify-center w-full h-full transition-colors",
                    isActive ? "text-primary" : "text-gray-400"
                  )}
                >
                  <item.icon className={cn("w-6 h-6 mb-1", isActive && "scale-110")} />
                  <span className="text-xs font-medium">{item.label}</span>
                </button>
              );
            })}
          </div>
        </nav>
      )}
    </div>
  );
}
