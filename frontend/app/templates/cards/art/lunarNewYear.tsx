import { type Props, base, r1, starPath } from './base';
export const Lixi = (p: Props) =>
  base('0 0 160 210', p, (
    <>
      <rect x="20" y="10" width="120" height="190" rx="10" fill="var(--accent)" />
      <rect x="30" y="20" width="100" height="170" rx="6" stroke="var(--accent3)" strokeOpacity=".6" strokeWidth="1.6" strokeDasharray="4 4" />
      <path d="M20 20c0-6 4-10 10-10h100c6 0 10 4 10 10v30L80 88 20 50z" fill="#000" fillOpacity=".14" />
      <circle cx="80" cy="88" r="25" fill="var(--accent3)" />
      <circle cx="80" cy="88" r="18" stroke="var(--accent)" strokeWidth="2" />
      {[0, 72, 144, 216, 288].map((a) => (
        <ellipse key={a} cx="80" cy="80" rx="4" ry="7" fill="var(--accent)" transform={`rotate(${a} 80 88)`} />
      ))}
      <circle cx="80" cy="88" r="3.5" fill="var(--accent3)" />
      {[[50, 160], [80, 150], [110, 160]].map(([x, y]) => (
        <g key={x} fill="var(--accent3)" fillOpacity=".8">
          {[0, 72, 144, 216, 288].map((a) => (
            <circle key={a} cx={r1(x + Math.cos((a * Math.PI) / 180) * 5)} cy={r1(y + Math.sin((a * Math.PI) / 180) * 5)} r="3.6" />
          ))}
        </g>
      ))}
    </>
  ));
export const BanhChung = (p: Props) =>
  base('0 0 200 200', p, (
    <>
      <rect x="30" y="40" width="140" height="140" rx="12" fill="var(--leaf)" />
      <path d="M40 60c30 10 90 10 120 0M40 160c30-10 90-10 120 0M50 50c10 30 10 100 0 120M150 50c-10 30-10 100 0 120" stroke="#fff" strokeOpacity=".18" strokeWidth="3" />
      <path d="M80 40v140M120 40v140M30 90h140M30 130h140" stroke="#e2cf96" strokeWidth="7" />
      <path d="M80 40v140M120 40v140M30 90h140M30 130h140" stroke="#000" strokeOpacity=".12" strokeWidth="1.5" strokeDasharray="3 5" />
      <path d="M100 40c-12-22 12-30 0-38 22 6 14 26 0 38z" fill="#e2cf96" />
      <rect x="84" y="100" width="32" height="20" rx="3" fill="var(--accent)" />
      <rect x="89" y="105" width="22" height="10" rx="2" stroke="var(--accent3)" strokeWidth="1.5" />
    </>
  ));
export const Firecrackers = (p: Props) =>
  base('0 0 140 250', p, (
    <>
      <path d="M70 18v220" stroke="var(--line)" strokeWidth="2" />
      {Array.from({ length: 9 }, (_, i) => {
        const y = 40 + i * 22;
        const side = i % 2 ? 1 : -1;
        return (
          <g key={i} transform={`translate(70 ${y}) rotate(${side * 58})`}>
            <rect x="-7" y="4" width="14" height="40" rx="3" fill="var(--accent)" />
            <rect x="-7" y="4" width="14" height="6" fill="var(--accent3)" />
            <rect x="-7" y="38" width="14" height="6" fill="var(--accent3)" />
            <path d="M0 44v6" stroke="var(--line)" strokeWidth="1.4" />
          </g>
        );
      })}
      <path d="M70 18c-16-14-30-4-22 6 6 8 16 2 22-6zM70 18c16-14 30-4 22 6-6 8-16 2-22-6z" fill="var(--accent3)" />
      <circle cx="70" cy="18" r="6" fill="var(--accent)" />
      <path d={starPath} fill="var(--accent3)" transform="translate(92 214) scale(.5)" />
      <path d={starPath} fill="var(--accent2)" transform="translate(28 226) scale(.36)" />
    </>
  ));
export const Kumquat = (p: Props) =>
  base('0 0 200 250', p, (
    <>
      <path d="M100 170v-50M100 150c-14-20-30-30-48-36M100 140c16-18 34-26 52-30" stroke="#6b4a3a" strokeWidth="6" strokeLinecap="round" />
      {[[100, 80, 52], [58, 104, 36], [144, 100, 38], [78, 60, 30], [126, 58, 30]].map(([x, y, r]) => (
        <circle key={`${x}${y}`} cx={x} cy={y} r={r} fill="var(--leaf)" />
      ))}
      {[[74, 72], [102, 54], [128, 76], [92, 98], [118, 104], [58, 102], [146, 98], [84, 44], [130, 46], [108, 80], [66, 124], [140, 124]].map(([x, y]) => (
        <g key={`${x}${y}`}>
          <circle cx={x} cy={y} r="8" fill="#f59e2b" />
          <circle cx={x - 2.5} cy={y - 2.5} r="2.2" fill="#fff" fillOpacity=".6" />
        </g>
      ))}
      <rect x="62" y="70" width="12" height="20" rx="2" fill="var(--accent)" transform="rotate(-10 68 80)" />
      <rect x="134" y="84" width="12" height="20" rx="2" fill="var(--accent)" transform="rotate(10 140 94)" />
      <path d="M58 170h84l-10 70H68z" fill="var(--accent)" />
      <rect x="52" y="164" width="96" height="14" rx="4" fill="var(--accent3)" />
      <path d="M70 196h60" stroke="var(--accent3)" strokeWidth="3" strokeDasharray="6 5" />
    </>
  ));
export const FruitTray = (p: Props) =>
  base('0 0 240 180', p, (
    <>
      <path d="M96 150h48l10 24H86z" fill="var(--accent)" />
      <ellipse cx="120" cy="150" rx="104" ry="16" fill="var(--accent)" />
      <ellipse cx="120" cy="146" rx="96" ry="11" fill="var(--accent3)" fillOpacity=".55" />
      <circle cx="120" cy="96" r="44" fill="#8cbf5a" />
      <path d="M96 66c10-8 28-10 40-2" stroke="#fff" strokeOpacity=".35" strokeWidth="4" strokeLinecap="round" />
      <path d="M118 52c-2-8 2-14 8-16" stroke="#6b4a3a" strokeWidth="3" strokeLinecap="round" />
      <path d="M126 46c8-8 20-6 22-2-8 6-16 6-22 2z" fill="var(--leaf)" />
      {[[60, 124, 22, '#f59e2b'], [176, 122, 24, '#f59e2b'], [92, 132, 18, 'var(--accent)'], [150, 134, 17, '#e9a62b'], [204, 136, 14, 'var(--accent)'], [36, 138, 14, '#e9a62b']].map(([x, y, r, c]) => (
        <g key={`${x}${y}`}>
          <circle cx={x} cy={y} r={r} fill={String(c)} />
          <circle cx={Number(x) - Number(r) * 0.35} cy={Number(y) - Number(r) * 0.35} r={Number(r) * 0.22} fill="#fff" fillOpacity=".5" />
        </g>
      ))}
      <path d="M40 104c10-26 40-34 58-24-24 0-40 10-50 32zM44 112c10-20 34-28 52-22-22 2-36 10-46 26z" fill="#f2c94c" stroke="#d4a82b" strokeWidth="1.2" />
    </>
  ));
export const Fireworks = (p: Props) =>
  base('0 0 240 200', p, (
    <>
      {(
        [
          [72, 76, 54, 'var(--accent)'],
          [176, 62, 42, 'var(--accent3)'],
          [140, 146, 34, 'var(--accent2)'],
        ] as const
      ).map(([cx, cy, r, c]) => (
        <g key={cx}>
          {Array.from({ length: 18 }, (_, i) => {
            const a = (i / 18) * Math.PI * 2;
            const x1 = r1(cx + Math.cos(a) * r * 0.3);
            const y1 = r1(cy + Math.sin(a) * r * 0.3);
            const x2 = r1(cx + Math.cos(a) * r);
            const y2 = r1(cy + Math.sin(a) * r);
            return (
              <g key={i}>
                <path d={`M${x1} ${y1}L${x2} ${y2}`} stroke={c} strokeWidth="2.6" strokeLinecap="round" />
                <circle cx={x2} cy={y2} r="3" fill={c} />
              </g>
            );
          })}
          <circle cx={cx} cy={cy} r="5" fill={c} />
        </g>
      ))}
      <path d={starPath} fill="var(--accent3)" transform="translate(16 150) scale(.5)" />
      <path d={starPath} fill="var(--accent2)" transform="translate(206 140) scale(.4)" />
    </>
  ));
export const Couplets = (p: Props) => {
  const scroll = (x: number) => (
    <g>
      <rect x={x - 6} y="34" width="62" height="8" rx="4" fill="#6b4a3a" />
      <rect x={x} y="40" width="50" height="196" fill="var(--accent)" />
      <rect x={x + 5} y="46" width="40" height="184" stroke="var(--accent3)" strokeWidth="1.6" />
      {[64, 100, 136, 172, 206].map((y, i) => (
        <path key={y} d={i % 2 ? `M${x + 15} ${y}h20M${x + 25} ${y - 8}v18` : `M${x + 14} ${y - 6}c8 4 14 4 22 0M${x + 18} ${y + 6}h14`} stroke="var(--accent3)" strokeWidth="3" strokeLinecap="round" />
      ))}
      <rect x={x - 6} y="234" width="62" height="8" rx="4" fill="#6b4a3a" />
    </g>
  );
  return base('0 0 220 250', p, (
    <>
      {scroll(20)}
      {scroll(150)}
      <rect x="80" y="6" width="60" height="44" rx="3" fill="var(--accent)" />
      <rect x="85" y="11" width="50" height="34" stroke="var(--accent3)" strokeWidth="1.6" />
      <circle cx="110" cy="28" r="10" fill="var(--accent3)" />
      <path d="M104 28h12M110 22v12" stroke="var(--accent)" strokeWidth="2.4" strokeLinecap="round" />
    </>
  ));
};
export const LuckyCoins = (p: Props) =>
  base('0 0 200 220', p, (
    <>
      <path d="M100 0v150" stroke="var(--accent)" strokeWidth="3" />
      {[40, 96, 152].map((y) => (
        <g key={y}>
          <path d={`M100 ${y - 26}a26 26 0 1 1 0 52 26 26 0 1 1 0-52zM94 ${y - 6}h12v12H94z`} fill="var(--accent3)" fillRule="evenodd" />
          <circle cx="100" cy={y} r="21" stroke="#000" strokeOpacity=".15" strokeWidth="1.5" />
          <path d={`M100 ${y - 17}v6M100 ${y + 11}v6M83 ${y}h6M111 ${y}h6`} stroke="#000" strokeOpacity=".2" strokeWidth="2.5" strokeLinecap="round" />
        </g>
      ))}
      <path d="M100 178c-6 0-10 4-10 10h20c0-6-4-10-10-10z" fill="var(--accent)" />
      <path d="M92 188l-6 30M97 188l-2 32M103 188l2 32M108 188l6 30" stroke="var(--accent)" strokeWidth="3" strokeLinecap="round" />
    </>
  ));
export const TetLanterns = (p: Props) =>
  base('0 0 230 230', p, (
    <>
      <path d="M0 6Q115 40 230 6" stroke="var(--line)" strokeWidth="1.5" />
      {[[64, 96], [166, 110]].map(([x, y]) => (
        <g key={x}>
          <path d={`M${x} 22V${y - 40}`} stroke="var(--line)" strokeWidth="1.5" />
          <circle cx={x} cy={y} r="58" fill="var(--accent3)" fillOpacity=".14" />
          <rect x={x - 16} y={y - 44} width="32" height="10" rx="3" fill="var(--accent3)" />
          <ellipse cx={x} cy={y} rx="44" ry="38" fill="var(--accent)" />
          <ellipse cx={x} cy={y} rx="22" ry="38" stroke="#000" strokeOpacity=".15" strokeWidth="2" />
          <path d={`M${x} ${y - 38}v76`} stroke="#000" strokeOpacity=".15" strokeWidth="2" />
          <circle cx={x} cy={y} r="13" fill="var(--accent3)" />
          <path d={`M${x - 6} ${y}h12M${x} ${y - 6}v12`} stroke="var(--accent)" strokeWidth="2.4" strokeLinecap="round" />
          <rect x={x - 16} y={y + 34} width="32" height="10" rx="3" fill="var(--accent3)" />
          <path d={`M${x - 8} ${y + 44}v34M${x} ${y + 44}v40M${x + 8} ${y + 44}v34`} stroke="var(--accent3)" strokeWidth="2.4" />
        </g>
      ))}
    </>
  ));
export const Watermelon = (p: Props) =>
  base('0 0 200 140', p, (
    <>
      <path d="M14 40a86 86 0 0 0 172 0z" fill="var(--leaf)" />
      <path d="M24 40a76 76 0 0 0 152 0z" fill="#f4f1e6" />
      <path d="M32 40a68 68 0 0 0 136 0z" fill="var(--accent)" />
      {[[64, 58], [86, 74], [100, 56], [114, 74], [136, 58], [100, 90], [76, 50], [124, 50]].map(([x, y]) => (
        <ellipse key={`${x}${y}`} cx={x} cy={y} rx="2.6" ry="4.4" fill="#2b2b33" transform={`rotate(${(x - 100) / 3} ${x} ${y})`} />
      ))}
      <path d="M40 44c20 6 40 8 60 8" stroke="#fff" strokeOpacity=".4" strokeWidth="3" strokeLinecap="round" />
    </>
  ));
export const CandyTray = (p: Props) =>
  base('0 0 220 200', p, (
    <>
      <circle cx="110" cy="100" r="88" fill="var(--accent3)" />
      <circle cx="110" cy="100" r="80" fill="var(--accent)" />
      {Array.from({ length: 6 }, (_, i) => {
        const a = (i / 6) * Math.PI * 2;
        return <path key={i} d={`M${r1(110 + Math.cos(a) * 26)} ${r1(100 + Math.sin(a) * 26)}L${r1(110 + Math.cos(a) * 80)} ${r1(100 + Math.sin(a) * 80)}`} stroke="var(--accent3)" strokeWidth="3" />;
      })}
      <circle cx="110" cy="100" r="26" fill="var(--accent3)" />
      <circle cx="110" cy="100" r="19" fill="var(--accent)" />
      {Array.from({ length: 6 }, (_, i) => {
        const a = ((i + 0.5) / 6) * Math.PI * 2;
        const cx = 110 + Math.cos(a) * 54;
        const cy = 100 + Math.sin(a) * 54;
        const fill = ['var(--accent3)', 'var(--leaf)', '#fff', 'var(--accent2)', '#f59e2b', 'var(--paper)'][i];
        return (
          <g key={i} fill={fill}>
            {[[-8, -6], [6, -8], [-2, 6], [10, 6], [-12, 8]].map(([dx, dy]) => (
              <circle key={`${dx}${dy}`} cx={r1(cx + dx)} cy={r1(cy + dy)} r="5" stroke="#000" strokeOpacity=".1" />
            ))}
          </g>
        );
      })}
      {[0, 90, 180, 270].map((a) => (
        <ellipse key={a} cx="110" cy="92" rx="3" ry="6" fill="var(--accent3)" transform={`rotate(${a} 110 100)`} />
      ))}
    </>
  ));
export const Teapot = (p: Props) =>
  base('0 0 230 180', p, (
    <>
      <path d="M78 40c-8-10 6-16-2-28M98 38c-8-10 6-16-2-28" stroke="var(--line)" strokeOpacity=".5" strokeWidth="3" strokeLinecap="round" />
      <path d="M140 92c26-6 34 14 22 28-6 8-14 10-24 8" stroke="var(--line)" strokeWidth="6" />
      <path d="M44 96c-20-8-30-28-32-42 14 4 24 16 34 26" fill="var(--paper)" stroke="var(--line)" strokeWidth="1.6" />
      <path d="M40 110c0-34 22-54 56-54s56 20 56 54-24 46-56 46-56-12-56-46z" fill="var(--paper)" stroke="var(--line)" strokeWidth="1.6" />
      <path d="M70 58c6-12 46-12 52 0" fill="var(--paper)" stroke="var(--line)" strokeWidth="1.6" />
      <circle cx="96" cy="48" r="7" fill="var(--accent)" />
      <path d="M44 112c26 10 78 10 104 0" stroke="var(--accent)" strokeWidth="5" />
      {[[70, 130], [96, 136], [122, 130]].map(([x, y]) => (
        <g key={x} fill="var(--accent)">
          {[0, 72, 144, 216, 288].map((a) => (
            <circle key={a} cx={r1(x + Math.cos((a * Math.PI) / 180) * 4)} cy={r1(y + Math.sin((a * Math.PI) / 180) * 4)} r="3" />
          ))}
        </g>
      ))}
      {[176, 208].map((x) => (
        <g key={x}>
          <path d={`M${x - 16} 134h32c0 16-6 24-16 24s-16-8-16-24z`} fill="var(--paper)" stroke="var(--line)" strokeWidth="1.6" />
          <path d={`M${x - 12} 140h24`} stroke="var(--accent)" strokeWidth="3" />
        </g>
      ))}
      <path d="M20 168h200" stroke="var(--line)" strokeOpacity=".4" strokeWidth="2" strokeLinecap="round" />
    </>
  ));
export const MaiBranch = (p: Props) =>
  base('0 0 280 200', p, (
    <>
      <path d="M8 192C50 160 90 150 130 120s70-70 140-96" stroke="#4a3328" strokeWidth="5.5" strokeLinecap="round" />
      <path d="M130 120c-6-30 4-60 22-84M200 64c24 10 44 30 58 56M86 152c-20-14-44-20-70-18" stroke="#4a3328" strokeWidth="3" strokeLinecap="round" />
      {[[42, 172, 1], [92, 146, 0.9], [130, 118, 1.1], [150, 44, 0.9], [140, 80, 0.7], [196, 66, 1], [246, 104, 0.9], [250, 34, 0.8], [30, 136, 0.7], [226, 82, 0.6], [62, 140, 0.6]].map(([x, y, s], i) => (
        <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>
          {[0, 72, 144, 216, 288].map((a) => (
            <circle key={a} cy="-9" r="8" fill="#f6c21c" transform={`rotate(${a + i * 11})`} />
          ))}
          <circle r="5" fill="#e8791e" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
            <circle key={a} cy="-7" r="1.3" fill="#c0391b" transform={`rotate(${a})`} />
          ))}
        </g>
      ))}
      {[[112, 134], [176, 84], [212, 46], [266, 124], [16, 134], [158, 30]].map(([x, y]) => (
        <ellipse key={x} cx={x} cy={y} rx="3.6" ry="5.4" fill="#e9a21a" stroke="#4a3328" strokeOpacity=".4" />
      ))}
      {[[70, 158, -30], [186, 76, 40], [232, 96, 70]].map(([x, y, a]) => (
        <ellipse key={x} cx={x} cy={y} rx="4" ry="8" fill="#7fae3e" transform={`rotate(${a} ${x} ${y})`} />
      ))}
    </>
  ));
export const DaoBranch = (p: Props) =>
  base('0 0 280 200', p, (
    <>
      <path d="M272 192C230 168 196 140 160 128S90 96 12 30" stroke="#4a3328" strokeWidth="6" strokeLinecap="round" />
      <path d="M160 128c10-34 4-70-14-100M96 86c-24 10-48 32-60 60M214 156c10-26 30-46 56-58" stroke="#4a3328" strokeWidth="3" strokeLinecap="round" />
      {[[232, 172, 1.1], [186, 140, 1], [152, 52, 0.9], [160, 92, 0.8], [104, 96, 1], [54, 60, 0.9], [46, 128, 0.8], [252, 110, 0.8], [20, 36, 0.6], [124, 116, 0.6]].map(([x, y, s], i) => (
        <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>
          {[0, 72, 144, 216, 288].map((a) => (
            <path key={a} d="M0 0C-11-4-12-18-4-21c2 1 3 3 4 1 1 2 2 0 4-1 8 3 7 17-4 21z" fill="#f4a3b8" transform={`rotate(${a + i * 9})`} />
          ))}
          {[36, 108, 180, 252, 324].map((a) => (
            <path key={a} d="M0 0C-6-3-7-11-2-13c1 1 2 2 2 0 0 2 1 1 2 0 5 2 4 10-2 13z" fill="#e8668a" transform={`rotate(${a + i * 9})`} />
          ))}
          <circle r="3.4" fill="#b0234e" />
          {[0, 60, 120, 180, 240, 300].map((a) => (
            <circle key={a} cy="-6" r="1.1" fill="#f6c94a" transform={`rotate(${a})`} />
          ))}
        </g>
      ))}
      {[[206, 150], [130, 38], [76, 76], [30, 150], [268, 100]].map(([x, y]) => (
        <ellipse key={x} cx={x} cy={y} rx="4" ry="6" fill="#e8668a" />
      ))}
      {[[214, 160, 30], [140, 110, -40], [70, 70, 60], [176, 132, -10]].map(([x, y, a]) => (
        <ellipse key={x} cx={x} cy={y} rx="3.6" ry="8" fill="#7fae3e" transform={`rotate(${a} ${x} ${y})`} />
      ))}
    </>
  ));
export const Blossom = (p: Props) =>
  base('0 0 48 48', p, (
    <>
      {[0, 72, 144, 216, 288].map((a) => (
        <circle key={a} cx="24" cy="13" r="10" fill="currentColor" transform={`rotate(${a} 24 24)`} />
      ))}
      <circle cx="24" cy="24" r="5" fill="#fff" fillOpacity=".55" />
    </>
  ));