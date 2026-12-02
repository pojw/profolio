import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: {
    default: 'Jaylin Hernandez | Portfolio',
    template: '%s | Jaylin Hernandez',
  },
  description: 'Software and AI projects by Jaylin Hernandez, an Artificial Intelligence student at Purdue University.',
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
