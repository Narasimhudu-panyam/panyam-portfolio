import type { Metadata } from 'next';
import './globals.css';
import { siteUrl } from './site-url';

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: 'Panyam Lakshmi Narasimhudu | Full Stack Developer',
  description:
    'MCA student and Full Stack Developer building modern web applications and AI-powered solutions using React, Next.js, Python, Flutter, Supabase, and Machine Learning.',
  keywords: [
    'Panyam Lakshmi Narasimhudu',
    'Full Stack Developer',
    'Python Developer',
    'Next.js Developer',
    'Flutter Developer',
    'AI Engineer',
    'React',
    'FastAPI',
    'Supabase',
    'Portfolio',
  ],
  authors: [{ name: 'Panyam Lakshmi Narasimhudu', url: siteUrl }],
  creator: 'Panyam Lakshmi Narasimhudu',
  publisher: 'Panyam Lakshmi Narasimhudu',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Panyam Lakshmi Narasimhudu | Full Stack Developer',
    description:
      'MCA student and Full Stack Developer building modern web applications and AI-powered solutions using React, Next.js, Python, Flutter, Supabase, and Machine Learning.',
    url: '/',
    siteName: 'Panyam Lakshmi Narasimhudu Portfolio',
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Panyam Lakshmi Narasimhudu - Full Stack Developer Portfolio',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Panyam Lakshmi Narasimhudu | Full Stack Developer',
    description:
      'MCA student and Full Stack Developer building modern web applications and AI-powered solutions using React, Next.js, Python, Flutter, Supabase, and Machine Learning.',
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: '/favicon.png',
    shortcut: '/favicon.png',
    apple: '/favicon.png',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="bg-ink text-slate-100 antialiased">{children}</body>
    </html>
  );
}
