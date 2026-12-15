import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'CupidBox — 12 Months Dating App Premium',
  description: 'CupidBox — premium dating and matrimony app bundles with 12-month validity.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
