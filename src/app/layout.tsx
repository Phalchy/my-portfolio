import type { Metadata } from "next";
import { EB_Garamond, Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const garamond = EB_Garamond({ subsets: ["latin"], variable: "--font-gara" });

export const metadata: Metadata = {
  title: "Твоё имя — Портфолио",
  description: "Портфолио графического дизайнера",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru" className={`${inter.variable} ${garamond.variable}`}>
      <body className="min-h-dvh antialiased font-sans">
        <div className="mx-auto max-w-6xl px-6 py-6">
          <Nav />
          {children}
          <Footer />
        </div>
      </body>
    </html>
  );
}

// ===== Навигация + Футер (в этом же файле для скорости) =====
function Nav() {
  return (
    <header className="flex items-center justify-between">
      <a href="/" className="font-serif text-2xl">Твоё имя</a>
      <nav className="flex gap-6 text-sm text-[var(--muted)]">
        <a href="/work" className="hover:text-[var(--fg)]">Работы</a>
        <a href="/about" className="hover:text-[var(--fg)]">Обо мне</a>
      </nav>
    </header>
  );
}
function Footer() {
  return (
    <footer className="mt-16 border-t border-white/10 pt-6 text-xs text-[var(--muted)]">
      © {new Date().getFullYear()} Твоё имя — Связь: <a className="underline" href="mailto:you@email.com">email</a>
    </footer>
  );
}