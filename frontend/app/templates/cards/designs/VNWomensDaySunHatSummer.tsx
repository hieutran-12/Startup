'use client';
import { type DesignProps, CardPage } from '../Card';
import { Dash, Petal, SunHat } from '../art/common';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/VNWomensDaySunHatSummer.css',
  bodyClass: 'VNWomensDaySunHatSummer',
  product: 'vietnameseWomensDay',
  texts: {
    Greeting: "Đi Đâu Cũng Được",
    T1: "Đi Đâu Cũng Được, Miễn Là Có Em",
    T2: "Lời Rủ Rê",
    T4: "Hẹn Em Đi Biển",
    T5: "Những Chuyến Đi",
    T6: "Mỗi chuyến đi cùng em đều là kỷ niệm đẹp.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('vietnameseWomensDay'),
};
export default function VNWomensDaySunHatSummer({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="tape" art={{ hero: <SunHat />, divider: <Dash />, closing: <SunHat />, fall: <Petal />, placeholder: <SunHat /> }} />;
}