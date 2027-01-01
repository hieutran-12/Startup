'use client';
import { TemplateView } from '@/app/templates/kit/TemplateView';
import { MusicPlayer } from '@/app/music/MusicPlayer';
import { useState } from 'react';
export function Demo({ templateKey }: { templateKey: string }) {
  const [win, setWin] = useState<Window | null>(null);
  return (
    <div style={{ position: 'fixed', inset: 0 }}>
      <TemplateView templateKey={templateKey} data={null} title="Xem Trước Mẫu Thiệp" onReady={setWin} motion />
      <MusicPlayer win={win} />
    </div>
  );
}