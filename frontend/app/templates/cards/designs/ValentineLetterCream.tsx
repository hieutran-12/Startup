'use client';
import { Envelope, Flourish, Heart } from '../art/common';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/ValentineLetterCream.css',
  bodyClass: 'ValentineLetterCream',
  product: 'valentine',
  texts: {
    Greeting: "With Love",
    T1: "Một Lá Thư Tình",
    T2: "Thân Gửi Em",
    T3: "Đã Bên Nhau",
    T4: "Lời Hẹn",
    T5: "Kỷ Niệm",
    T6: "Thương em, hôm nay & mãi về sau.",
  },
  labels: cardLabels(true),
  sample: () => sampleFor('valentine'),
};
export default function ValentineLetterCream({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="envelope" art={{ hero: <Envelope />, divider: <Flourish />, closing: <Heart />, fall: <Heart />, placeholder: <Heart /> }} />;
}