'use client';
import { Leaves, Petal, Wildflowers } from '../art/common';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/WomensDayWildflowerSunset.css',
  bodyClass: 'WomensDayWildflowerSunset',
  product: 'womensDay',
  texts: {
    Greeting: "Golden Hour",
    T1: "Gửi Bạn Một Buổi Chiều Thật Đẹp",
    T2: "Lời Chúc",
    T4: "Hẹn Gặp",
    T5: "Những Buổi Chiều",
    T6: "Chúc bạn luôn rực rỡ như nắng chiều.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('womensDay'),
};
export default function WomensDayWildflowerSunset({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="gate" art={{ hero: <Wildflowers />, divider: <Leaves />, closing: <Wildflowers />, fall: <Petal />, placeholder: <Wildflowers /> }} />;
}