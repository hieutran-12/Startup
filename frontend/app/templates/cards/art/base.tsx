import type { ReactNode, SVGProps } from 'react';
export type Props = SVGProps<SVGSVGElement>;
export const base = (viewBox: string, props: Props, children: ReactNode) => (
  <svg viewBox={viewBox} fill="none" aria-hidden="true" focusable="false" {...props}>
    {children}
  </svg>
);
export const r1 = (v: number) => Math.round(v * 10) / 10;
export const starPath = 'M24 2c1.8 11.6 10.4 20.2 22 22-11.6 1.8-20.2 10.4-22 22-1.8-11.6-10.4-20.2-22-22C13.6 22.2 22.2 13.6 24 2z';
export const heartPath = 'M24 42S2 28 2 14C2 6.8 7.6 2 13.6 2 18 2 21.6 4.6 24 8.4 26.4 4.6 30 2 34.4 2 40.4 2 46 6.8 46 14c0 14-22 28-22 28z';
export const trio = ['var(--accent)', 'var(--accent2)', 'var(--accent3)'];