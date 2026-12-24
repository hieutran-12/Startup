'use client';
import { type ReactNode, useState } from 'react';
// Tấm ảnh in có chú thích; ảnh không tải được thì thay bằng tranh của mẫu thay vì biểu tượng ảnh vỡ
export function Print({ src, alt, caption, className = '', fallback }: { src: string; alt: string; caption?: ReactNode; className?: string; fallback: ReactNode }) {
  const [broken, setBroken] = useState('');
  return (
    <span className={`jn-print ${className}`}>
      <span className="jn-photo">{src && src !== broken ? <img src={src} alt={alt} draggable={false} onError={() => setBroken(src)} /> : fallback}</span>
      <span className="jn-caption">{caption}</span>
    </span>
  );
}
