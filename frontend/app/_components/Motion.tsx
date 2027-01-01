'use client';
import { LazyMotion, MotionConfig, type MotionValue, domAnimation, m, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { cascade, lift, move, numeral, onceInView, word } from '@/app/_lib/motion';
import { Fragment, type ReactNode, useEffect, useRef, useState } from 'react';
const visibleWithoutScript = '[data-reveal],[data-reveal] *{opacity:1!important;transform:none!important}';
export function MotionRoot({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user" transition={move.base}>
        {children}
      </MotionConfig>
    </LazyMotion>
  );
}
export function RevealFallback() {
  return (
    <noscript>
      <style>{visibleWithoutScript}</style>
    </noscript>
  );
}
const revealTags = { div: m.div, section: m.section, p: m.p, h2: m.h2, ol: m.ol, ul: m.ul, li: m.li, span: m.span };
const revealKinds = { solo: lift, group: cascade, item: lift, numeral };
export function Reveal({ as = 'div', kind = 'solo', className, children }: { as?: keyof typeof revealTags; kind?: keyof typeof revealKinds; className?: string; children: ReactNode }) {
  const Tag = revealTags[as];
  const trigger = kind === 'solo' || kind === 'group' ? { 'data-reveal': '', initial: 'hidden', whileInView: 'shown', viewport: onceInView } : {};
  return <Tag className={className} variants={revealKinds[kind]} {...trigger}>{children}</Tag>;
}
export function Words({ text, className }: { text: string; className?: string }) {
  return text.split(' ').map((part, i) => (
    <Fragment key={i}>
      {i > 0 && ' '}
      <m.span className={className} style={{ display: 'inline-block' }} variants={word}>{part}</m.span>
    </Fragment>
  ));
}
function LitWord({ progress, from, to, children }: { progress: MotionValue<number>; from: number; to: number; children: string }) {
  const opacity = useTransform(progress, [from, to], [0.22, 1]);
  return <m.span style={{ opacity }}>{children}</m.span>;
}
export function LitText({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduced = useReducedMotion();
  const [still, setStill] = useState(false);
  useEffect(() => setStill(Boolean(reduced)), [reduced]);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.92', 'end 0.58'] });
  const parts = text.split(' ');
  const span = 1 / parts.length;
  if (still) return <p key="still" className={className}>{text}</p>;
  return (
    <p key="lit" ref={ref} className={className} data-reveal>
      {parts.map((part, i) => (
        <Fragment key={i}>
          {i > 0 && ' '}
          <LitWord progress={scrollYProgress} from={i * span * 0.85} to={Math.min(1, i * span * 0.85 + span * 3)}>{part}</LitWord>
        </Fragment>
      ))}
    </p>
  );
}