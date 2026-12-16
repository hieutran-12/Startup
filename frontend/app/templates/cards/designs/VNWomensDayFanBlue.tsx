'use client';
import { Corner, Fan, Flourish } from '../art/common';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/VNWomensDayFanBlue.css',
  bodyClass: 'VNWomensDayFanBlue',
  product: 'vietnameseWomensDay',
  texts: {
    Greeting: "Nét Xưa",
    T1: "Gửi Em, Dịu Dàng Như Nét Xưa",
    T2: "Thư Tay",
    T4: "Hẹn Em",
    T5: "Những Kỷ Niệm",
    T6: "Em là nét đẹp xưa mà anh trân trọng mãi.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('vietnameseWomensDay'),
};
export default function VNWomensDayFanBlue({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="frame" art={{ hero: <Fan />, divider: <Flourish />, closing: <Fan />, corner: <Corner />, placeholder: <Fan /> }} />;
}