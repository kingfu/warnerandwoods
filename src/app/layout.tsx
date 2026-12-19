import './globals.css';
import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  metadataBase: new URL('https://warnerandwoods.com'),
  title: {
    default: 'The Humanity Blueprint',
    template: '%s | Warner & Woods',
  },
  description:
    'Explore The Humanity Blueprint, a near-future science-fiction series of Mars exploration, first contact, and humanity’s future beyond Earth.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-black text-white min-h-screen">
        <Navbar />
        <main>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}