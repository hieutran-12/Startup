'use client';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import { Dot, Leaves } from '../art/common';
import { Lavender } from '../art/womensDay';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/WomensDayLavenderBlue.css',
  bodyClass: 'WomensDayLavenderBlue',
  product: 'womensDay',
  texts: {
    Greeting: "Peaceful Days",
    T1: "Gửi Bạn Những Ngày Thật Bình Yên",
    T2: "Lời Chúc",
    T4: "Lời Hẹn",
    T5: "Khoảnh Khắc Bình Yên",
    T6: "Chúc bạn luôn an yên giữa những bộn bề.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('womensDay'),
};
export default function WomensDayLavenderBlue({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="blob" art={{ hero: <Lavender />, divider: <Leaves />, closing: <Lavender />, fall: <Dot />, placeholder: <Lavender /> }} />;
}