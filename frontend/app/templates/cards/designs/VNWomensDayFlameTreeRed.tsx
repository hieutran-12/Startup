'use client';
import { FlameTree, Leaves, Petal } from '../art/common';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/VNWomensDayFlameTreeRed.css',
  bodyClass: 'VNWomensDayFlameTreeRed',
  product: 'vietnameseWomensDay',
  texts: {
    Greeting: "Thanh Xuân",
    T1: "Gửi Em, Người Con Gái Của Thanh Xuân Anh",
    T2: "Lời Thương",
    T4: "Hẹn Em Về Trường Cũ",
    T5: "Những Mùa Phượng Nở",
    T6: "Em là mùa hè rực rỡ nhất của anh.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('vietnameseWomensDay'),
};
export default function VNWomensDayFlameTreeRed({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="gate" art={{ hero: <FlameTree />, divider: <Leaves />, closing: <FlameTree />, fall: <Petal />, placeholder: <FlameTree /> }} />;
}