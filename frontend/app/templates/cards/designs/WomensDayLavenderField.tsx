'use client';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import { Dot, Leaves } from '../art/common';
import { Lavender } from '../art/womensDay';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/WomensDayLavenderField.css',
  bodyClass: 'WomensDayLavenderField',
  product: 'womensDay',
  texts: {
    Greeting: "With Love",
    T1: "Một Chút Oải Hương Cho Ngày Của Bạn",
    T2: "Lời Chúc Bình Yên",
    T4: "Lời Hẹn",
    T5: "Khoảnh Khắc Bình Yên",
    T6: "Chúc bạn luôn an yên như cánh đồng oải hương.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('womensDay'),
};
export default function WomensDayLavenderField({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="split" art={{ hero: <Lavender />, divider: <Leaves />, closing: <Lavender />, fall: <Dot />, placeholder: <Lavender /> }} />;
}