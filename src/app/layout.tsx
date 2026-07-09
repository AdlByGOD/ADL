import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'ADL - Car Detailing',
  description: 'Professional car detailing services',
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
      </body>
    </html>
  );
}
