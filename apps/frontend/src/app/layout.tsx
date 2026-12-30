import type { Metadata } from 'next';
import { Plus_Jakarta_Sans } from 'next/font/google';
import type { ReactNode } from 'react';
import { AppNavbar } from '@/components/AppNavbar';
import './globals.css';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '500', '600', '700'],
});

export const metadata: Metadata = {
  title: 'Splitty — wyjazdy i rozliczenia bez spięć',
  description: 'Wydatki, podział kosztów, rozliczenia i kody dostępu dla grupy znajomych.',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pl">
      <body className={plusJakarta.className}>
        <AppNavbar />
        <main className="container py-2">{children}</main>
      </body>
    </html>
  );
}
