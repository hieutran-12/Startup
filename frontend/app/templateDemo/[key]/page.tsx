'use client';
import { TemplateView, hasDesign } from '@/app/templates/kit/TemplateView';
import { Music } from '@/app/templates/kit/Music';
import { notFound } from 'next/navigation';
import { use, useState } from 'react';
export default function TemplateDemoPage({ params }: { params: Promise<{ key: string }> }) {
  const { key } = use(params);
  const [win, setWin] = useState<Window | null>(null);
  if (!hasDesign(key)) notFound();
  return (
    <div style={{ position: 'fixed', inset: 0 }}>
      <TemplateView templateKey={key} data={null} title="Xem Trước Mẫu Thiệp" onReady={setWin} motion />
      <Music win={win} />
    </div>
  );
}