import { ImageResponse } from 'next/og';
export const size = { width: 180, height: 180 };
export const contentType = 'image/png';
const ring = (left: number) => ({ position: 'absolute' as const, left, top: 50, width: 80, height: 80, borderRadius: 40, border: '9px solid #9c3459' });
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', position: 'relative', background: '#f6e8ea' }}>
        <div style={ring(32)} />
        <div style={ring(68)} />
      </div>
    ),
    size,
  );
}