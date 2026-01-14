import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import ScrollRevealScript from '@/components/ScrollRevealScript';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: {
    default: 'Nutricionista | Alimentación Saludable',
    template: '%s | Nutricionista',
  },
  description: 'Servicios de nutrición personalizados para una vida más saludable. Planes nutricionales adaptados a tus necesidades.',
  keywords: ['nutricionista', 'alimentación saludable', 'dieta personalizada', 'nutrición', 'bienestar'],
  authors: [{ name: 'Nutricionista' }],
  creator: 'Nutricionista',
  publisher: 'Nutricionista',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: 'website',
    locale: 'es_ES',
    url: '/',
    siteName: 'Nutricionista',
    title: 'Nutricionista | Alimentación Saludable',
    description: 'Servicios de nutrición personalizados para una vida más saludable',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Nutricionista - Alimentación Saludable',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Nutricionista | Alimentación Saludable',
    description: 'Servicios de nutrición personalizados para una vida más saludable',
    images: ['/og-image.jpg'],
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
  verification: {
    // Agrega tu código de verificación de Google Search Console si lo tienes
    // google: 'tu-codigo-de-verificacion',
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
    ],
    apple: [
      { url: '/apple-icon.png', sizes: '180x180', type: 'image/png' },
    ],
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#16a34a' },
    { media: '(prefers-color-scheme: dark)', color: '#15803d' },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" data-scroll-behavior="smooth">
      <body className={inter.className}>
        <ScrollRevealScript />
        {children}
      </body>
    </html>
  );
}

