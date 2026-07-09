import type { Metadata } from 'next';
import './globals.css';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'ADL - Professional Car Detailing',
  description: 'Premium car detailing services with M-Pesa payment integration',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-white text-secondary">
        {children}
        <Footer />
      </body>
    </html>
  );
}
