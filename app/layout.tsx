import type { Metadata } from "next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";

// ─── Metadata ────────────────────────────────
export const metadata: Metadata = {
  title: "ABHISHEK — Creator, Video Editor & Builder",
  description:
    "Personal portfolio and journey of Abhishek: engineering student, video editor, creator, and builder. Documenting the intersection of storytelling, technology, and engineering.",
  icons: {
    icon: "/favicon.svg",
  },
};

// ─── Root Layout ─────────────────────────────
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Geist+Mono:wght@100..800&family=Geist:wght@100..900&display=swap" rel="stylesheet" />
      </head>
      <body className="antialiased selection:bg-[#F4F1EC] selection:text-[#111111] bg-black text-white">
        {/* Moving Film Grain Overlay */}
        <div className="noise-overlay pointer-events-none" />
        
        {children}
        <SpeedInsights />
      </body>
    </html>
  );
}
