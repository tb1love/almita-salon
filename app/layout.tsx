import type { Metadata } from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import './globals.css';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import WhatsAppButton from '@/components/widgets/WhatsAppButton';
import CallButton from '@/components/widgets/CallButton';
import { localBusinessSchema } from '@/lib/schema';

const inter = Inter({
  subsets: ['latin', 'cyrillic'],
  variable: '--font-inter',
  display: 'swap',
});

const playfair = Playfair_Display({
  subsets: ['latin', 'cyrillic'],
  variable: '--font-playfair',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://almita.ru'),
  title: 'Салон красоты Al\'mita на ул. Мясниковой | Калининский район Новосибирска',
  description: 'Салон красоты Al\'mita в Калининском районе Новосибирска. Стрижки, окрашивание, маникюр, кератиновое выпрямление. Рейтинг 4.8★. Pet-friendly салон с доступной средой. Онлайн-запись 24/7.',
  keywords: 'салон красоты Новосибирск, парикмахерская Калининский район, маникюр Мясникова, кератиновое выпрямление Новосибирск, pet-friendly салон',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Салон красоты Al\'mita — ваш уютный салон в Калининском районе',
    description: 'Стрижки, окрашивание, маникюр с рейтингом 4.8★ на Яндекс.Картах. Ул. Мясниковой, 30.',
    url: 'https://almita.ru',
    siteName: 'Салон красоты Al\'mita',
    type: 'website',
    locale: 'ru_RU',
    images: [
      {
        url: '/opengraph-image',
        width: 1200,
        height: 630,
        alt: 'Салон красоты Al\'mita',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Салон красоты Al\'mita',
    description: 'Стрижки, окрашивание, маникюр и онлайн-запись 24/7 в Калининском районе Новосибирска.',
    images: ['/twitter-image'],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru" data-scroll-behavior="smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
      </head>
      <body className={`${inter.variable} ${playfair.variable}`}>
        <a href="#main-content" className="skip-link">
          Перейти к содержимому
        </a>
        <Header />
        <main id="main-content" className="min-h-screen">
          {children}
        </main>
        <Footer />
        <WhatsAppButton />
        <CallButton />
      </body>
    </html>
  );
}