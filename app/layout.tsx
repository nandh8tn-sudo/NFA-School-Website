import type { Metadata } from 'next';
import '../styles/globals.css';
import Navigation from '@/components/common/Navigation';
import Footer from '@/components/common/Footer';

export const metadata: Metadata = {
  title: 'NFS - National Future School | Excellence in Education',
  description: 'Experience world-class school education with cutting-edge facilities, expert faculty, and student-centric approach. Join NFS for a transformative educational journey.',
  keywords: 'School, Education, International School, Academic Excellence, NFA',
  robots: 'index, follow',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <link rel="icon" href="/favicon.ico" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@100;200;300;400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-gradient-to-br from-navy via-[#0f1935] to-navy text-light">
        <Navigation />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
