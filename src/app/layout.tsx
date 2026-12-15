import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'CupidBox — 12 Months Dating App Premium',
  description: 'Unlock dating app premium for 12 full months with CupidBox.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
