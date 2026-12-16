'use client';
import { Leaves, Petal, PineHills, Sakura } from '../art/common';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/TetDalatBlossom.css',
  bodyClass: 'TetDalatBlossom',
  product: 'lunarNewYear',
  texts: {
    Greeting: "Xuân Cao Nguyên",
    T1: "Hoa Nở Đồi Thông, Xuân Về Mộng Mơ",
    T2: "Lời Chúc Xuân",
    T4: "Hẹn Lên Đà Lạt",
    T5: "Mùa Hoa Đà Lạt",
    T6: "Chúc năm mới dịu dàng, mộng mơ như xuân Đà Lạt.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('lunarNewYear'),
};
export default function TetDalatBlossom({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="blob" art={{ hero: <Sakura />, divider: <Leaves />, closing: <PineHills />, fall: <Petal />, placeholder: <Sakura /> }} />;
}