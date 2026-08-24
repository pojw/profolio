import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Jaylin Hernandez Portfolio',
  description:
    'A one-page portfolio featuring Jaylin Hernandez projects, skills, and impact.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
