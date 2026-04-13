import type { Metadata } from "next";
import "./globals.css";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";

export const metadata: Metadata = {
  title: "CWORLD — AI World Visual Assets Marketplace",
  description: "Discover AI-generated characters, spaces, and desktop pets. Import into your Claworld dashboard with one click.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 44 44'><rect x='4' y='4' width='16' height='16' rx='4' fill='%23FF385C'/><rect x='24' y='4' width='16' height='16' rx='4' fill='%23A8C4A0'/><rect x='4' y='24' width='16' height='16' rx='4' fill='%239BB5C8'/><rect x='24' y='24' width='16' height='16' rx='4' fill='%23C4A882'/></svg>" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Quicksand:wght@400;500;600;700&family=Nunito:wght@400;600;700&family=Press+Start+2P&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <SiteHeader />
        <main className="main-content">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
