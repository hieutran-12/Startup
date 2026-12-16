'use client';
import { Bamboo, Leaves, Petal } from '../art/common';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/TetBambooGreen.css',
  bodyClass: 'TetBambooGreen',
  product: 'lunarNewYear',
  texts: {
    Greeting: "Năm Mới Bình An",
    T1: "Trúc Xanh Vươn Cao, Năm Mới Vững Vàng",
    T2: "Lời Chúc Bình An",
    T4: "Hẹn Gặp Đầu Xuân",
    T5: "Ngày Xuân Thanh Bình",
    T6: "Chúc năm mới vững vàng như trúc, an yên như gió.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('lunarNewYear'),
};
export default function TetBambooGreen({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="tape" art={{ hero: <Bamboo />, divider: <Leaves />, closing: <Bamboo />, fall: <Petal />, placeholder: <Bamboo /> }} />;
}