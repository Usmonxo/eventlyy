import type { Metadata } from 'next';
import Script from 'next/script';
import Link from 'next/link';
import './globals.css';

export const metadata: Metadata = {
  title: "EVENTLY — O'zbekiston Tadbirlar va To'yxonalar Ekotizimi",
  description: "To'yxonalar, jihozlar ijarasi, dekoratsiya va keytering boshqaruvi"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="uz">
      <head>
        <Script src="https://telegram.org/js/telegram-web-app.js" strategy="beforeInteractive" />
      </head>
      <body className="bg-stone-50 text-zinc-900 antialiased min-h-screen flex flex-col">
        <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-stone-200">
          <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
            <Link href="/" className="flex items-center gap-2 font-black text-lg tracking-tight text-zinc-900">
              <span className="w-8 h-8 rounded-xl bg-amber-600 text-white flex items-center justify-center font-extrabold text-sm">E</span>
              <span>EVENTLY<span className="text-amber-600">.uz</span></span>
            </Link>
            <nav className="hidden md:flex items-center gap-6 text-xs font-bold text-zinc-600">
              <Link href="/venues" className="hover:text-amber-700 transition">To&apos;yxonalar</Link>
              <Link href="/themes" className="hover:text-amber-700 transition">Dekor &amp; Mavzular</Link>
              <Link href="/events/new" className="hover:text-amber-700 transition">Tadbir Yaratish</Link>
              <Link href="/dashboard" className="hover:text-amber-700 transition">Hamkor Kabineti</Link>
            </nav>
            <div className="flex items-center gap-2">
              <Link href="/events/new" className="px-3.5 py-2 rounded-xl bg-zinc-900 text-white text-xs font-bold hover:bg-zinc-800 transition">
                + Yangi Tadbir
              </Link>
            </div>
          </div>
        </header>
        <main className="flex-1">{children}</main>
        <footer className="bg-white border-t border-stone-200 py-8 mt-12">
          <div className="max-w-6xl mx-auto px-4 flex flex-wrap items-center justify-between gap-4 text-xs text-zinc-500">
            <span className="font-bold text-zinc-800">EVENTLY Uzbekistan — To&apos;y va Tadbirlar Ekotizimi</span>
            <span>Toshkent • Samarqand • Buxoro • Farg&apos;ona</span>
          </div>
        </footer>
      </body>
    </html>
  );
}