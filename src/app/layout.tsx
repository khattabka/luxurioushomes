import type { Metadata } from 'next';
import { Playfair_Display, Inter } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import WhatsAppButton from '@/components/layout/WhatsAppButton';
import { ThemeProvider } from '@/components/ThemeProvider';

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: '055 Luxurious Homes — South Africa\'s Premier Luxury Cabin Rentals',
    template: '%s | 055 Luxurious Homes',
  },
  description:
    'Discover 20 handpicked luxury cabin retreats across South Africa — Limpopo, Mpumalanga, KwaZulu-Natal, and the Western Cape. Book your ultimate African escape today.',
  keywords: [
    'luxury cabin rentals South Africa',
    'luxury cabins Mpumalanga',
    'game lodge rental',
    'bush cabin KZN',
    'Limpopo luxury retreat',
    'Western Cape cabin rental',
    'luxury self-catering South Africa',
  ],
  openGraph: {
    type: 'website',
    siteName: '055 Luxurious Homes',
    locale: 'en_ZA',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1549144511-f099e773c147?w=1200&q=80',
        width: 1200,
        height: 630,
        alt: '055 Luxurious Homes — South Africa Luxury Cabins',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-ZA" className={`${playfair.variable} ${inter.variable}`} suppressHydrationWarning>
      <body className="bg-stone-50 dark:bg-stone-950 text-stone-900 dark:text-white antialiased font-sans">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <Navbar />
          <main>{children}</main>
          <Footer />
          <WhatsAppButton />
        </ThemeProvider>
      </body>
    </html>
  );
}
