'use client';
import { type DesignProps, CardPage } from '../Card';
import { Heart, HeartLine } from '../art/common';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/ValentineNoirRed.css',
  bodyClass: 'ValentineNoirRed',
  product: 'valentine',
  texts: {
    Greeting: "Love",
    T1: "Chỉ Có Em",
    T2: "Lời Anh Muốn Nói",
    T3: "Bên Nhau",
    T4: "Hẹn Em",
    T5: "Chúng Ta",
    T6: "Chỉ cần là em.",
  },
  labels: cardLabels(true),
  sample: () => sampleFor('valentine'),
};
export default function ValentineNoirRed({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="split" art={{ hero: <Heart />, divider: <HeartLine />, closing: <Heart />, placeholder: <Heart /> }} />;
}