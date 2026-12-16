'use client';
import { MilkFlower } from '../art/vietnameseWomensDay';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import { Dot, Leaves } from '../art/common';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/VNWomensDayMilkFlowerNight.css',
  bodyClass: 'VNWomensDayMilkFlowerNight',
  product: 'vietnameseWomensDay',
  texts: {
    Greeting: "Đêm Hà Nội",
    T1: "Gửi Em Một Đêm Thu Hoa Sữa",
    T2: "Lời Thì Thầm",
    T4: "Hẹn Em Dạo Hồ",
    T5: "Những Đêm Thu",
    T6: "Hương hoa sữa nồng nàn như nỗi nhớ em.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('vietnameseWomensDay'),
};
export default function VNWomensDayMilkFlowerNight({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="oval" art={{ hero: <MilkFlower />, divider: <Leaves />, closing: <MilkFlower />, fall: <Dot />, placeholder: <MilkFlower /> }} />;
}