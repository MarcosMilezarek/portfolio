import { Montserrat, JetBrains_Mono } from 'next/font/google';

export const montserrat = Montserrat({
  variable: '--font-montserrat',
  weight: ['400', '500', '600'],
  display: 'swap',
  subsets: ['latin'],
});

export const jetbrainsMono = JetBrains_Mono({
  variable: '--font-jetbrains',
  weight: ['400'],
  display: 'swap',
  subsets: ['latin'],
});
