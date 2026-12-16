'use client';
import { type DesignProps, CardPage } from '../Card';
import { Watermelon } from '../art/lunarNewYear';
import { cardLabels, sampleFor } from '../copy';
import { Dash, Dot } from '../art/common';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/TetWatermelonFresh.css',
  bodyClass: 'TetWatermelonFresh',
  product: 'lunarNewYear',
  texts: {
    Greeting: "Năm Mới Đỏ May",
    T1: "Đỏ Như Ruột Dưa, May Mắn Cả Năm",
    T2: "Lời Chúc May Mắn",
    T4: "Hẹn Đi Chúc Tết",
    T5: "Tết Vui Nhà Mình",
    T6: "Chúc năm mới may mắn đỏ như ruột dưa.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('lunarNewYear'),
};
export default function TetWatermelonFresh({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="scallop" art={{ hero: <Watermelon />, divider: <Dash />, closing: <Watermelon />, fall: <Dot />, placeholder: <Watermelon /> }} />;
}