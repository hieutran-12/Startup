'use client';
import { Flourish, LilyOfValley, Petal } from '../art/common';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/VNWomensDayLilyValleyWhite.css',
  bodyClass: 'VNWomensDayLilyValleyWhite',
  product: 'vietnameseWomensDay',
  texts: {
    Greeting: "Hạnh Phúc",
    T1: "Gửi Em Những Chiếc Chuông Hạnh Phúc",
    T2: "Lời Thương",
    T4: "Hẹn Em",
    T5: "Những Khoảnh Khắc",
    T6: "Chúc em mỗi ngày đều ngập tràn hạnh phúc.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('vietnameseWomensDay'),
};
export default function VNWomensDayLilyValleyWhite({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="heart" art={{ hero: <LilyOfValley />, divider: <Flourish />, closing: <LilyOfValley />, fall: <Petal />, placeholder: <LilyOfValley /> }} />;
}