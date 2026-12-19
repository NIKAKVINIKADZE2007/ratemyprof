import type { Metadata } from 'next';
import { Inter, Noto_Sans_Georgian, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { Footer } from '@/features/home/components/composite/Footer';
import { hasLocale, NextIntlClientProvider } from 'next-intl';
import { routing } from '@/features/i18/routing';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import { Navbar } from '@/shared/components/primitive/Navbar';

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-plus-jakarta-sans',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
});

const notoSansGeorgian = Noto_Sans_Georgian({
  subsets: ['georgian', 'latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-noto-sans-georgian',
});

export const metadata: Metadata = {
  title: 'ProfRating.ge — Rate My Professor for Georgian Universities',
  description:
    'Honest, anonymous reviews of lecturers and courses across Georgian universities.',
};

interface LocaleLayoutProps {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}
export default async function RootLayout({
  children,
  params,
}: LocaleLayoutProps) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  return (
    <html
      lang={locale}
      className={`${plusJakartaSans.variable} ${inter.variable} ${notoSansGeorgian.variable}`}
    >
      <body className='font-sans min-h-screen flex flex-col'>
        <NextIntlClientProvider>
          <Suspense
            fallback={
              <header className='sticky top-0 z-40 h-16 bg-white/95 backdrop-blur border-b border-surface-border' />
            }
          >
            <Navbar />
          </Suspense>
          {children}
          <Footer />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
