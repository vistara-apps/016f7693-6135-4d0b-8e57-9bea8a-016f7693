
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Providers } from './providers';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Daily Fortune',
  description: 'Swipe, feel seen, stash the spark—an AI fortune cookie that fits in your pocket.',
  openGraph: {
    title: 'Daily Fortune',
    description: 'Swipe, feel seen, stash the spark—an AI fortune cookie that fits in your pocket.',
    images: ['/icon.png'],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
