import type { Metadata } from 'next';
import Script from 'next/script';
import './globals.css';

export const metadata: Metadata = {
  title: 'EVENTLY — O''zbekiston Tadbirlar va To''yxonalar Ekotizimi',
  description: 'To''yxonalar, jihozlar ijarasi, dekoratsiya va keytering boshqaruvi'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="uz">
      <head>
        <Script src="https://telegram.org/js/telegram-web-app.js" strategy="beforeInteractive" />
      </head>
      <body className="bg-stone-50 text-zinc-900 antialiased">{children}</body>
    </html>
  );
}
