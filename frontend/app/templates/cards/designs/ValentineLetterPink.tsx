'use client';
import { Envelope, Heart, HeartLine } from '../art/common';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/ValentineLetterPink.css',
  bodyClass: 'ValentineLetterPink',
  product: 'valentine',
  texts: {
    Greeting: "Love Letter",
    T1: "Lá Thư Anh Viết Cho Em",
    T2: "Thân Gửi Em",
    T3: "Những Lá Thư Đã Gửi",
    T4: "Lời Hẹn",
    T5: "Kỷ Niệm",
    T6: "Thương em, hôm nay & mãi về sau.",
  },
  labels: cardLabels(true),
  sample: () => sampleFor('valentine'),
};
export default function ValentineLetterPink({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="envelope" art={{ hero: <Envelope />, divider: <HeartLine />, closing: <Heart />, fall: <Heart />, placeholder: <Heart /> }} />;
}