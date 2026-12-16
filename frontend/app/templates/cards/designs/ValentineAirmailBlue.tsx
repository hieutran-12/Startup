'use client';
import { Envelope, Flourish, Heart, PaperPlane } from '../art/common';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/ValentineAirmailBlue.css',
  bodyClass: 'ValentineAirmailBlue',
  product: 'valentine',
  texts: {
    Greeting: "Par Avion",
    T1: "Lá Thư Tình Gửi Em",
    T2: "Thư Tay",
    T3: "Những Lá Thư Đã Gửi",
    T4: "Hẹn Em",
    T5: "Tem Thư Kỷ Niệm",
    T6: "Dù xa đến đâu, thư anh vẫn sẽ tìm đến em.",
  },
  labels: cardLabels(true),
  sample: () => sampleFor('valentine'),
};
export default function ValentineAirmailBlue({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="stamp" art={{ hero: <PaperPlane />, divider: <Flourish />, closing: <Envelope />, fall: <Heart />, placeholder: <Envelope /> }} />;
}