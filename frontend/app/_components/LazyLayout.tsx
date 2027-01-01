'use client';
import dynamic from 'next/dynamic';
export const LazyPublicLayout = dynamic(() => import('@/app/_components/Site').then((module) => module.PublicLayout));