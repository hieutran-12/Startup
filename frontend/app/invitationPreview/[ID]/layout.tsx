import type { ReactNode } from 'react';
import type { Metadata } from 'next';
export const metadata: Metadata = { title: { absolute: 'Xem Trước Thiệp · Vows' }, robots: { index: false, follow: false } };
export default function Layout({ children }: { children: ReactNode }) {
  return children;
}