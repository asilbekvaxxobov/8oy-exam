import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Foydalanuvchilar',
  description: 'JSONPlaceholder API dan foydalanuvchilar ro‘yxati',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="uz">
      <body className="antialiased">{children}</body>
    </html>
  );
}