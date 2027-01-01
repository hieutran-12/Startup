'use client';
import { Alert, type MantineTransition } from '@mantine/core';
import { lift, move, settle, sketch } from '@/app/_lib/motion';
import { AnimatePresence, m, useReducedMotion } from 'motion/react';
import type { ReactNode } from 'react';
const sheetRise: MantineTransition = { in: { opacity: 1, transform: 'none' }, out: { opacity: 0, transform: 'translateY(22px) scale(0.97)' }, transitionProperty: 'opacity, transform' };
export function useSheetTransition() {
  const reduced = useReducedMotion();
  return { transition: reduced ? ('fade' as const) : sheetRise, duration: reduced ? 120 : 260, exitDuration: 160, timingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)' };
}
export function DrawnCheck({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <m.path d="M5 12.5l4.5 4.5L19 7.5" variants={sketch} initial="hidden" animate="shown" />
    </svg>
  );
}
export function Notice({ show, tone, mb, children }: { show: boolean; tone: 'red' | 'green'; mb?: string; children: ReactNode }) {
  const reduced = useReducedMotion();
  const folded = reduced ? { opacity: 0 } : { opacity: 0, height: 0 };
  return (
    <AnimatePresence initial={false}>
      {show && (
        <m.div initial={folded} animate={{ opacity: 1, height: 'auto' }} exit={folded} transition={move.base} style={{ overflow: 'hidden' }}>
          <Alert color={tone} mb={mb} icon={tone === 'green' ? <DrawnCheck /> : undefined}>
            {children}
          </Alert>
        </m.div>
      )}
    </AnimatePresence>
  );
}
export function Swap({ text }: { text: string }) {
  return (
    <AnimatePresence initial={false} mode="popLayout">
      <m.span key={text} style={{ display: 'inline-block' }} initial={{ opacity: 0, y: 9 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -9 }} transition={move.quick}>
        {text}
      </m.span>
    </AnimatePresence>
  );
}
export function Chips({ children }: { children: ReactNode }) {
  return (
    <AnimatePresence initial={false} mode="popLayout">
      {children}
    </AnimatePresence>
  );
}
const small = { opacity: 0, scale: 0.8 };
export function Chip({ children }: { children: ReactNode }) {
  return (
    <m.div initial={small} animate={{ opacity: 1, scale: 1 }} exit={small} transition={move.glide}>
      {children}
    </m.div>
  );
}
export function Phase({ name, children }: { name: string; children: ReactNode }) {
  return (
    <AnimatePresence initial={false} mode="wait">
      <m.div key={name} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8, transition: move.leave }}>
        {children}
      </m.div>
    </AnimatePresence>
  );
}
export function Appear({ children }: { children: ReactNode }) {
  return (
    <m.div variants={lift} initial="hidden" animate="shown">
      {children}
    </m.div>
  );
}
export function QRIn({ src, alt }: { src: string; alt: string }) {
  return <m.img src={src} alt={alt} width={88} height={88} variants={settle} initial="hidden" animate="shown" style={{ borderRadius: 8, background: '#fff' }} />;
}