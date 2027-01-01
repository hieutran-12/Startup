import { PublicLayout } from '@/app/_components/Site';
import type { ReactNode } from 'react';
export default function Layout({ children }: { children: ReactNode }) {
  return <PublicLayout>{children}</PublicLayout>;
}