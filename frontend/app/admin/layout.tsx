import { RequireAuth } from '@/app/_components/shared';
import type { ReactNode } from 'react';
import type { Metadata } from 'next';
import '@mantine/charts/styles.css';
export const metadata: Metadata = { title: 'Quản Trị', robots: { index: false, follow: false } };
export default function Layout({ children }: { children: ReactNode }) {
  return <RequireAuth>{children}</RequireAuth>;
}