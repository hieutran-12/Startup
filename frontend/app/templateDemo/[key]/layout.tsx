import type { ReactNode } from 'react';
import type { Metadata } from 'next';
export const metadata: Metadata = { title: 'Xem Trước Mẫu Thiệp', robots: { index: false, follow: true } };
export default function Layout({ children }: { children: ReactNode }) {
  return children;
}