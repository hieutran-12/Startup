'use client';
import { MilkFlower } from '../art/vietnameseWomensDay';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import { Dot, Leaves } from '../art/common';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/VNWomensDayMilkFlowerGreen.css',
  bodyClass: 'VNWomensDayMilkFlowerGreen',
  product: 'vietnameseWomensDay',
  texts: {
    Greeting: "Hà Nội Mùa Thu",
    T1: "Gửi Em Mùa Hoa Sữa",
    T2: "Lời Thương Mùa Thu",
    T4: "Hẹn Em Dạo Hồ Gươm",
    T5: "Những Mùa Thu Hà Nội",
    T6: "Mùa hoa sữa nào cũng muốn đi cùng em.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('vietnameseWomensDay'),
};
export default function VNWomensDayMilkFlowerGreen({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="tape" art={{ hero: <MilkFlower />, divider: <Leaves />, closing: <MilkFlower />, fall: <Dot />, placeholder: <MilkFlower /> }} />;
}