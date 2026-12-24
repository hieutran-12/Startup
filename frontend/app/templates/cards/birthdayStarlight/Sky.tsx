import type { CSSProperties } from 'react';
const moon = '/templates/birthdayStarlight/moon.webp';
const sparkle = 'M0-10C.9-2.6 2.6-.9 10 0 2.6.9.9 2.6 0 10-.9 2.6-2.6.9-10 0-2.6-.9-.9-2.6 0-10Z';
// Vị trí sao tính sẵn theo công thức để máy chủ và trình duyệt vẽ giống nhau
const stars = Array.from({ length: 84 }, (_, i) => ({ x: (i * 61.8034 + 7) % 100, y: ((i * 38.1966) % 86) * (0.6 + ((i * 7) % 5) / 10), size: i % 11 === 0 ? 3 : i % 3 === 0 ? 2 : 1.3, lively: i % 4 === 0 }));
export function Sky() {
  return (
    <div className="st-sky" aria-hidden="true">
      {stars.map(({ x, y, size, lively }, i) => (
        <i key={i} data-lively={lively || undefined} style={{ left: `${x.toFixed(2)}%`, top: `${y.toFixed(2)}%`, width: size, height: size, '--i': i % 9 } as CSSProperties} />
      ))}
      <svg className="st-hills" viewBox="0 0 1200 200" preserveAspectRatio="none">
        <path className="st-hillFar" d="M0 118C150 62 270 78 420 104S690 40 850 74s240 50 350 14V200H0Z" />
        <path className="st-hillNear" d="M0 160C190 112 330 170 520 150s330-52 470-18 150 26 210 12V200H0Z" />
      </svg>
    </div>
  );
}
export const Moon = ({ className = '' }: { className?: string }) => <img src={moon} alt="" aria-hidden="true" draggable={false} className={`st-moon ${className}`} />;
export const Sparkle = ({ className = '' }: { className?: string }) => (
  <svg className={`st-sparkle ${className}`} viewBox="-10 -10 20 20" aria-hidden="true">
    <path d={sparkle} />
  </svg>
);
// Vành thiên văn: hai vòng mảnh có vạch chia như bản đồ sao cổ
export const Dial = ({ className = '' }: { className?: string }) => (
  <svg className={`st-dial ${className}`} viewBox="-200 -200 400 400" aria-hidden="true">
    <circle r="196" />
    <circle r="182" />
    <circle r="189" className="st-ticks" pathLength="360" />
    {[0, 90, 180, 270].map((turn) => (
      <path key={turn} d={sparkle} transform={`rotate(${turn}) translate(0 -189)`} className="st-dialStar" />
    ))}
  </svg>
);
export const nightPhoto = (
  <span className="st-noPhoto">
    <Moon />
  </span>
);
