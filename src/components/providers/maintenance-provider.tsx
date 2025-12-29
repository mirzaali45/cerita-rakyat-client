"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";

interface PublicSettings {
  appName: string;
  appVersion: string;
  maintenanceMode: boolean;
}

export function MaintenanceProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const checkMaintenance = async () => {
      try {
        const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api";
        
        // Use native fetch (NOT axios) to avoid interceptors
        const response = await fetch(`${API_URL}/public/settings`, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        });

        if (response.ok) {
          const result = await response.json();
          const settings: PublicSettings = result.data;

          const isMaintenancePage = pathname === "/maintenance";

          if (settings.maintenanceMode && !isMaintenancePage) {
            router.push("/maintenance");
            return;
          }
          
          if (!settings.maintenanceMode && isMaintenancePage) {
            router.push("/");
            return;
          }
        }
      } catch (error) {
        // Silent fail - don't block app
        console.log("Maintenance check failed:", error);
      } finally {
        setReady(true);
      }
    };

    checkMaintenance();
  }, [pathname, router]);

  // Always render children - don't block
  return <>{children}</>;
}