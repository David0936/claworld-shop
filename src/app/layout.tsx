import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CWORLD — AI Companion Lifestyle Store",
  description: "Curated characters, spaces, and desktop pets for your AI companion. Build a home for your agent.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 44 44'><rect x='4' y='4' width='16' height='16' rx='4' fill='%23C07850'/><rect x='24' y='4' width='16' height='16' rx='4' fill='%23A8C4A0'/><rect x='4' y='24' width='16' height='16' rx='4' fill='%239BB5C8'/><rect x='24' y='24' width='16' height='16' rx='4' fill='%23C4A882'/></svg>" />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}
