'use client';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import { Dot, Leaves } from '../art/common';
import { Mimosa } from '../art/womensDay';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/WomensDayMimosaGold.css',
  bodyClass: 'WomensDayMimosaGold',
  product: 'womensDay',
  texts: {
    Greeting: "Festa della Donna",
    T1: "Một Nhành Mimosa Cho Ngày 8/3",
    T2: "Lời Chúc Dịu Dàng",
    T4: "Lời Hẹn",
    T5: "Những Khoảnh Khắc",
    T6: "Mimosa là lời cảm ơn dịu dàng gửi đến bạn.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('womensDay'),
};
export default function WomensDayMimosaGold({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="frame" art={{ hero: <Mimosa />, divider: <Leaves />, closing: <Mimosa />, fall: <Dot />, placeholder: <Mimosa /> }} />;
}