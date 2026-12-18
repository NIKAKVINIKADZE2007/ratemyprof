import type { Metadata } from 'next';
import { Plus_Jakarta_Sans, Noto_Sans_Georgian } from 'next/font/google';

import './globals.css';
import { LocaleProvider } from '@/shared/components/lib/locale-context';
import { Navbar } from '@/shared/components/layout/navbar';
import { Footer } from '@/shared/components/layout/footer';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-plus-jakarta',
  display: 'swap',
});

const notoGeorgian = Noto_Sans_Georgian({
  subsets: ['georgian'],
  variable: '--font-noto-georgian',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'ProfRating.ge — Rate Professors & Universities in Georgia',
    template: '%s | ProfRating.ge',
  },
  description:
    'Anonymous student reviews for professors and universities across Georgia.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang='en'
      className={`${plusJakarta.variable} ${notoGeorgian.variable}`}
    >
      <body className='flex min-h-screen flex-col bg-surface font-sans text-ink antialiased'>
        <LocaleProvider>
          <Navbar />
          <div className='flex-1'>{children}</div>
          <Footer />
        </LocaleProvider>
      </body>
    </html>
  );
}
