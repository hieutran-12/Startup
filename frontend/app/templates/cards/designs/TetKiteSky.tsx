'use client';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import { Blossom } from '../art/lunarNewYear';
import { Kite, Leaves } from '../art/common';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/TetKiteSky.css',
  bodyClass: 'TetKiteSky',
  product: 'lunarNewYear',
  texts: {
    Greeting: "Spring Has Come",
    T1: "Diều Bay Trời Xuân, Ước Mơ Vươn Xa",
    T2: "Lời Chúc Năm Mới",
    T4: "Hẹn Du Xuân",
    T5: "Trời Xuân Trong Xanh",
    T6: "Chúc năm mới bay cao, bay xa như cánh diều.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('lunarNewYear'),
};
export default function TetKiteSky({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="blob" art={{ hero: <Kite />, divider: <Leaves />, closing: <Kite />, fall: <Blossom />, placeholder: <Kite /> }} />;
}