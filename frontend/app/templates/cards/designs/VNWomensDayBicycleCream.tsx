'use client';
import { Bicycle, Leaves, Petal } from '../art/common';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/VNWomensDayBicycleCream.css',
  bodyClass: 'VNWomensDayBicycleCream',
  product: 'vietnameseWomensDay',
  texts: {
    Greeting: "Phố Thu",
    T1: "Chở Em Đi Khắp Phố Phường",
    T2: "Lời Thương Gửi Em",
    T4: "Hẹn Em Dạo Phố",
    T5: "Những Vòng Xe Kỷ Niệm",
    T6: "Anh muốn chở em đi hết những mùa thu.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('vietnameseWomensDay'),
};
export default function VNWomensDayBicycleCream({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="scallop" art={{ hero: <Bicycle />, divider: <Leaves />, closing: <Bicycle />, fall: <Petal />, placeholder: <Bicycle /> }} />;
}