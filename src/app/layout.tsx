import type { Metadata } from 'next';
import { GeistSans } from 'geist/font/sans';
import './globals.css';

export const metadata: Metadata = {
  title: 'Shrish Gupta | Portfolio',
  description: 'Architecting Systems. Crafting Intelligence.',
  keywords: ['portfolio', 'developer', 'AI/ML', 'Full Stack', 'Shrish Gupta'],
  authors: [{ name: 'Shrish Gupta' }],
  openGraph: {
    title: 'Shrish Gupta | Portfolio',
    description: 'Architecting Systems. Crafting Intelligence.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={GeistSans.className}>
        {children}
      </body>
    </html>
  );
}