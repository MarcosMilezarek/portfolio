import { Geist, Geist_Mono } from 'next/font/google';

export const geist = Geist({
  variable: '--font-geist',
  weight: ['400', '500', '600'],
  display: 'swap',
  subsets: ['latin'],
});

export const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  weight: ['400', '500'],
  display: 'swap',
  subsets: ['latin'],
});
