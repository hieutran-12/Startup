'use client';
import { routes, useAuth } from '@/app/shared';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
export default function RegisterPage() {
  const { openAuth } = useAuth();
  const router = useRouter();
  useEffect(() => {
    openAuth('register');
    router.replace(routes.home);
  }, [openAuth, router]);
  return null;
}