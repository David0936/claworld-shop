import type { Metadata } from "next";
import "./globals.css";
import { Nav } from "@/components/Nav";

export const metadata: Metadata = {
  title: "Claworld Shop — Pixel Skin Marketplace",
  description: "Buy and sell pixel art skins for your AI agent. Steam-style marketplace.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Nav />
        <main style={{ paddingTop: 64 }}>
          {children}
        </main>
        <footer className="footer">
          <div className="page-container">
            <p>© 2026 Claworld Shop — Pixel Skin Marketplace · 
              <a href="https://shop.claworld.ai" style={{ color: "var(--accent)", marginLeft: 8 }}>shop.claworld.ai</a>
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
