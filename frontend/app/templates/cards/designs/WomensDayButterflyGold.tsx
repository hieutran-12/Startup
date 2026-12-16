'use client';
import { type DesignProps, CardPage } from '../Card';
import { Butterfly, Flourish } from '../art/common';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/WomensDayButterflyGold.css',
  bodyClass: 'WomensDayButterflyGold',
  product: 'womensDay',
  texts: {
    Greeting: "Spread Your Wings",
    T1: "Chúc Bạn Dang Rộng Đôi Cánh",
    T2: "Lời Chúc",
    T4: "Hẹn Gặp",
    T5: "Những Chuyến Bay",
    T6: "Hãy cứ bay thật cao, bạn xứng đáng với cả bầu trời.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('womensDay'),
};
export default function WomensDayButterflyGold({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="hexagon" art={{ hero: <Butterfly />, divider: <Flourish />, closing: <Butterfly />, fall: <Butterfly />, placeholder: <Butterfly /> }} />;
}