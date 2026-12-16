'use client';
import { Confetti, Gerbera, Petal } from '../art/common';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/WomensDayGerberaRainbow.css',
  bodyClass: 'WomensDayGerberaRainbow',
  product: 'womensDay',
  texts: {
    Greeting: "Colorful You",
    T1: "Chúc Bạn Một Ngày Thật Nhiều Màu Sắc",
    T2: "Lời Chúc Vui Vẻ",
    T4: "Hẹn Bạn Nhé",
    T5: "Những Sắc Màu",
    T6: "Chúc cuộc sống của bạn luôn rực rỡ sắc màu.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('womensDay'),
};
export default function WomensDayGerberaRainbow({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="ring" art={{ hero: <Gerbera />, divider: <Confetti />, closing: <Gerbera />, fall: <Petal />, placeholder: <Gerbera /> }} />;
}