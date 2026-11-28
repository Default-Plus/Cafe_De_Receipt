import type { Metadata } from 'next';
import { Cormorant_Garamond, Gowun_Batang, Space_Mono } from 'next/font/google';
import './globals.css';

const spaceMono = Space_Mono({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-space-mono',
});

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
});

const gowunBatang = Gowun_Batang({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-gowun-batang',
});

export const metadata: Metadata = {
  title: 'Café de Receipt',
  description: '햇살 드는 나만의 홈카페 포커스 룸 & 감열지 영수증 프린터',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="ko"
      className={`${spaceMono.variable} ${cormorant.variable} ${gowunBatang.variable}`}
    >
      <body className="bg-[#F1ECE2] text-[#231F1B] antialiased selection:bg-[#8C6239]/20 selection:text-[#1C1917]">
        {children}
      </body>
    </html>
  );
}