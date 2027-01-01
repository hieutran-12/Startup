import { type AnimationEvent, useEffect, useRef, useState } from 'react';
import styles from './Phones.module.css';
import { useInView } from 'motion/react';
import Link from 'next/link';
type Tone = 'Red' | 'Jade' | 'Ivory';
type Card = { key: string; name: string; tone: Tone; top: string };
const cards: Card[] = [
  { key: 'DoubleHappinessRed', name: 'Song Hỷ - Đỏ', tone: 'Red', top: '#800000' },
  { key: 'LotusV2Green', name: 'Liên Hoa V2 - Xanh', tone: 'Ivory', top: '#fcf6e8' },
  { key: 'BaroqueV2DarkGreen', name: 'Baroque V2 - Xanh Đậm', tone: 'Jade', top: '#0a1a0c' },
  { key: 'DragonPhoenixV3Red', name: 'Long Phụng V3 - Đỏ', tone: 'Red', top: '#790014' },
  { key: 'MinimalismPurple', name: 'Minimalism - Tím', tone: 'Ivory', top: '#ffffff' },
];
const petals = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const stripOf = (key: string) => `/media/phone${key}.webp`;
const frontOf = (tone: Tone) => `/media/gate${tone}Front.webp`;
const backOf = (tone: Tone) => `/media/gate${tone}Back.webp`;
const preload = (...sources: string[]) => {
  for (const src of sources) new Image().src = src;
};
function Leaf({ side, tone, last }: { side: 'left' | 'right'; tone: Tone; last: Tone }) {
  return (
    <span className={`${styles.leaf} ${styles[side]}`} data-tone={tone}>
      <span className={styles.front}>
        {last !== tone && <img src={frontOf(last)} alt="" draggable={false} />}
        <img className={last === tone ? undefined : styles.fresh} src={frontOf(tone)} alt="" draggable={false} />
        <span className={styles.sheen} />
      </span>
      <span className={styles.back}><img src={backOf(tone)} alt="" draggable={false} /></span>
      <span className={styles.edge} />
    </span>
  );
}
function GatePhone() {
  const [turn, setTurn] = useState(0);
  const card = cards[turn % cards.length];
  const next = cards[(turn + 1) % cards.length];
  const last = turn ? cards[(turn - 1) % cards.length].tone : card.tone;
  useEffect(() => preload(stripOf(next.key), frontOf(next.tone), backOf(next.tone)), [next]);
  const onAnimationEnd = (e: AnimationEvent<HTMLElement>) => {
    if (e.currentTarget === e.target) setTurn((now) => now + 1);
  };
  return (
    <div className={styles.place}>
      <span className={styles.shadow} />
      <Link className={styles.phone} href={`/templates?template=${card.key}`} aria-label={`Xem Mẫu Thiệp ${card.name}`}>
        <span key={`halo${turn}`} className={styles.halo} />
        <img className={styles.body} src="/media/gatePhone.webp" alt="" width={1080} height={1620} draggable={false} />
        <span className={`${styles.pose} ${styles.screen}`} style={{ backgroundColor: card.top }}>
          <img key={turn} className={styles.strip} src={stripOf(card.key)} alt="" width={520} height={4899} onAnimationEnd={onAnimationEnd} />
          <span className={styles.camera} />
          <span key={`dark${turn}`} className={styles.dark} />
        </span>
        <span key={`gate${turn}`} className={`${styles.pose} ${styles.gate}`} aria-hidden="true">
          <Leaf side="left" tone={card.tone} last={last} />
          <Leaf side="right" tone={card.tone} last={last} />
        </span>
        <span key={`petals${turn}`} className={styles.petals} aria-hidden="true">
          {petals.map((petal) => <i key={petal}><b /></i>)}
        </span>
      </Link>
    </div>
  );
}
export function Phones({ shown }: { shown: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const playing = useInView(ref);
  useEffect(() => preload('/media/gatePhone.webp', '/media/gatePetals.webp', stripOf(cards[0].key), frontOf(cards[0].tone), backOf(cards[0].tone)), []);
  return (
    <div ref={ref} className={styles.phones} data-paused={!playing || undefined}>
      {shown && <GatePhone />}
    </div>
  );
}