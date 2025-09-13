// app/layout.tsx (App Router, server component)
import './globals.css';
import type { Metadata } from 'next';
import { ClerkProvider } from '@clerk/nextjs';
import AuthHeader from '../components/AuthHeader';

export const metadata: Metadata = {
  title: 'My Clerk App',
  description: 'Next.js + Clerk starter (App Router)',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <ClerkProvider>
          <AuthHeader />
          <main>{children}</main>
        </ClerkProvider>
      </body>
    </html>
  );
}
