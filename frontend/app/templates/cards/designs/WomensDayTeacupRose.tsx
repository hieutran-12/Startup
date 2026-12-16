'use client';
import { Flourish, Petal, Teacup } from '../art/common';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/WomensDayTeacupRose.css',
  bodyClass: 'WomensDayTeacupRose',
  product: 'womensDay',
  texts: {
    Greeting: "Tea Time",
    T1: "Mời Bạn Một Tách Trà Ngày 8/3",
    T2: "Lời Chúc Ấm Áp",
    T4: "Hẹn Bạn Uống Trà",
    T5: "Những Buổi Chiều Bình Yên",
    T6: "Chúc bạn luôn có những buổi chiều thật bình yên.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('womensDay'),
};
export default function WomensDayTeacupRose({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="scallop" art={{ hero: <Teacup />, divider: <Flourish />, closing: <Teacup />, fall: <Petal />, placeholder: <Teacup /> }} />;
}