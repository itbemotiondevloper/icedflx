import type { Metadata } from 'next';
import './globals.css';
import './pages.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import GlobalEffects from '@/components/GlobalEffects';

export const metadata: Metadata = {
  title: 'ICEDFLX — Jewellery / Street / Culture',
  description: 'Custom-made iced-out jewellery, chains, watches, rings, and grillz.',
  icons: {
    icon: '/favicon.png',
    apple: '/favicon.png',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link href="https://fonts.cdnfonts.com/css/ethnocentric" rel="stylesheet" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Saira+Stencil+One&family=Saira:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <svg width="0" height="0" style={{ position: 'absolute' }}>
          <defs>
            <linearGradient id="ig" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#fff" />
              <stop offset=".5" stopColor="#9fd8ff" />
              <stop offset="1" stopColor="#e8f6ff" />
            </linearGradient>
          </defs>
        </svg>
        <GlobalEffects />
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
