// import type { Metadata, Viewport } from "next";
// import { Inter } from "next/font/google";
// import "./globals.css";
// import { Toaster } from "@/components/ui/toaster";

// const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

// export const metadata: Metadata = {
//   title: "Cerita Rakyat Indonesia",
//   description: "Aplikasi membaca cerita rakyat Indonesia untuk anak-anak",
//   manifest: "/manifest.webmanifest",
//   appleWebApp: {
//     capable: true,
//     statusBarStyle: "default",
//     title: "Cerita Rakyat",
//   },
// };

// export const viewport: Viewport = {
//   width: "device-width",
//   initialScale: 1,
//   maximumScale: 1,
//   userScalable: false,
//   themeColor: "#3b82f6",
// };

// export default function RootLayout({
//   children,
// }: Readonly<{
//   children: React.ReactNode;
// }>) {
//   return (
//     <html lang="id">
//       <head>
//         <link rel="apple-touch-icon" href="/icons/icon-192.png" />
//         <meta name="apple-mobile-web-app-capable" content="yes" />
//         <meta name="apple-mobile-web-app-status-bar-style" content="default" />
//       </head>
//       <body className={`${inter.variable} font-sans antialiased`}>
//         {children}
//         <Toaster />
//       </body>
//     </html>
//   );
// }
import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { MaintenanceProvider } from "@/components/providers/maintenance-provider";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "Cerita Rakyat Indonesia",
  description: "Aplikasi membaca cerita rakyat Indonesia untuk anak-anak",
  manifest: "/manifest.webmanifest",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Cerita Rakyat",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: "#3b82f6",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <head>
        <link rel="apple-touch-icon" href="/icons/icon-192.png" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
      </head>
      <body className={`${inter.variable} font-sans antialiased`}>
        <MaintenanceProvider>
          {children}
        </MaintenanceProvider>
        <Toaster />
      </body>
    </html>
  );
}