'use client';
import { type DesignProps, CardPage } from '../Card';
import { Dash, Petal, SunHat } from '../art/common';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/WomensDaySunHatBeach.css',
  bodyClass: 'WomensDaySunHatBeach',
  product: 'womensDay',
  texts: {
    Greeting: "Sunny Days",
    T1: "Chúc Bạn Những Chuyến Đi Thật Rực Rỡ",
    T2: "Lời Chúc",
    T4: "Hẹn Đi Biển",
    T5: "Những Chuyến Đi",
    T6: "Chúc bạn luôn tự do & rạng rỡ như nắng biển.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('womensDay'),
};
export default function WomensDaySunHatBeach({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="tape" art={{ hero: <SunHat />, divider: <Dash />, closing: <SunHat />, fall: <Petal />, placeholder: <SunHat /> }} />;
}