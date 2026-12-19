import type { Metadata } from 'next';
import { Inter, Noto_Sans_Georgian, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { Footer } from '@/features/home/components/composite/Footer';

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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang='en'
      className={`${plusJakartaSans.variable} ${inter.variable} ${notoSansGeorgian.variable}`}
    >
      <body className='font-sans min-h-screen flex flex-col'>
        {children}
        <Footer />
      </body>
    </html>
  );
}
