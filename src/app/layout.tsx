import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Rocket Learning – Flight Management',
  description: 'Flight booking and management system',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body suppressHydrationWarning className="bg-zinc-50 text-black dark:bg-black dark:text-white">
        {children}
      </body>
    </html>
  );
}
