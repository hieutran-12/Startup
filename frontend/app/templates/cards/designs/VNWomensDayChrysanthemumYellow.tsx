'use client';
import { Chrysanthemum, Corner, Flourish, Petal } from '../art/common';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/VNWomensDayChrysanthemumYellow.css',
  bodyClass: 'VNWomensDayChrysanthemumYellow',
  product: 'vietnameseWomensDay',
  texts: {
    Greeting: "Mùa Thu Của Em",
    T1: "Gửi Em Sắc Vàng Mùa Thu",
    T2: "Lời Thương",
    T4: "Hẹn Em",
    T5: "Những Ngày Thu",
    T6: "Chúc em luôn ấm áp như nắng thu.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('vietnameseWomensDay'),
};
export default function VNWomensDayChrysanthemumYellow({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="frame" art={{ hero: <Chrysanthemum />, divider: <Flourish />, closing: <Chrysanthemum />, fall: <Petal />, corner: <Corner />, placeholder: <Chrysanthemum /> }} />;
}