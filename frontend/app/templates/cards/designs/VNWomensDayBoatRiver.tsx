'use client';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import { Boat, Leaves } from '../art/common';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/VNWomensDayBoatRiver.css',
  bodyClass: 'VNWomensDayBoatRiver',
  product: 'vietnameseWomensDay',
  texts: {
    Greeting: "Thương Em",
    T1: "Gửi Em, Cô Gái Miền Sông Nước",
    T2: "Lời Thương",
    T4: "Hẹn Em Về Quê",
    T5: "Những Chuyến Đi",
    T6: "Thương em như sông thương nước, chẳng bao giờ cạn.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('vietnameseWomensDay'),
};
export default function VNWomensDayBoatRiver({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="film" art={{ hero: <Boat />, divider: <Leaves />, closing: <Boat />, placeholder: <Boat /> }} />;
}