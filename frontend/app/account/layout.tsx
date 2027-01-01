import { PublicLayout } from '@/app/_components/Site';
import { RequireAuth } from '@/app/_components/shared';
import type { ReactNode } from 'react';
import type { Metadata } from 'next';
export const metadata: Metadata = { robots: { index: false, follow: false } };
export default function Layout({ children }: { children: ReactNode }) {
  return (
    <PublicLayout>
      <RequireAuth>{children}</RequireAuth>
    </PublicLayout>
  );
}