'use client';
import { DaisySprigs } from '../art/vietnameseWomensDay';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import { Leaves, Petal } from '../art/common';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/VNWomensDayDaisyWhite.css',
  bodyClass: 'VNWomensDayDaisyWhite',
  product: 'vietnameseWomensDay',
  texts: {
    Greeting: "Mùa Cúc Họa Mi",
    T1: "Gửi Em Mùa Cúc Họa Mi",
    T2: "Lời Thương Đầu Đông",
    T4: "Hẹn Em Dạo Phố",
    T5: "Những Ngày Thu Hà Nội",
    T6: "Chúc em luôn trong trẻo như mùa cúc họa mi.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('vietnameseWomensDay'),
};
export default function VNWomensDayDaisyWhite({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="arch" art={{ hero: <DaisySprigs />, divider: <Leaves />, closing: <DaisySprigs />, fall: <Petal />, placeholder: <DaisySprigs /> }} />;
}