'use client';
import { Chrysanthemum, Leaves, Petal } from '../art/common';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/TetChrysanthemumYellow.css',
  bodyClass: 'TetChrysanthemumYellow',
  product: 'lunarNewYear',
  texts: {
    Greeting: "Vạn Sự Như Ý",
    T1: "Cúc Vàng Rạng Rỡ, Xuân Thắm Trường Thọ",
    T2: "Lời Chúc Sức Khỏe",
    T4: "Hẹn Chúc Tết",
    T5: "Những Ngày Xuân Vàng",
    T6: "Chúc năm mới mạnh khỏe, rạng rỡ như hoa cúc.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('lunarNewYear'),
};
export default function TetChrysanthemumYellow({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="scallop" art={{ hero: <Chrysanthemum />, divider: <Leaves />, closing: <Chrysanthemum />, fall: <Petal />, placeholder: <Chrysanthemum /> }} />;
}