import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'CupidBox — Monthly Dating App Premium',
  description: 'CupidBox — monthly premium dating and matrimony app bundles with secure PayPlus checkout.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
