'use client';
import { Flourish, Petal, Sakura } from '../art/common';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/WomensDaySakuraWhite.css',
  bodyClass: 'WomensDaySakuraWhite',
  product: 'womensDay',
  texts: {
    Greeting: "Blossom",
    T1: "Gửi Người Dịu Dàng Như Hoa Anh Đào",
    T2: "Lời Chúc Mùa Xuân",
    T4: "Lời Mời",
    T5: "Những Mùa Hoa",
    T6: "Chúc bạn một ngày 8/3 nở rộ như mùa hoa.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('womensDay'),
};
export default function WomensDaySakuraWhite({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="oval" art={{ hero: <Sakura />, divider: <Flourish />, closing: <Sakura />, fall: <Petal />, placeholder: <Sakura /> }} />;
}