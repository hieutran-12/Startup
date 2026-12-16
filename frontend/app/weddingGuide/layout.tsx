import { PublicLayout } from '@/app/shared';
import type { ReactNode } from 'react';
export default function Layout({ children }: { children: ReactNode }) {
  return <PublicLayout>{children}</PublicLayout>;
}