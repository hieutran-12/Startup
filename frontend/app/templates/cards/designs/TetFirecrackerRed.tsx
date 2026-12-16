'use client';
import { type DesignProps, CardPage } from '../Card';
import { Firecrackers } from '../art/lunarNewYear';
import { cardLabels, sampleFor } from '../copy';
import { Bit, Confetti } from '../art/common';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/TetFirecrackerRed.css',
  bodyClass: 'TetFirecrackerRed',
  product: 'lunarNewYear',
  texts: {
    Greeting: "Happy Lunar New Year",
    T1: "Pháo Nổ Đón Xuân, Vạn Sự Hanh Thông",
    T2: "Lời Chúc Năm Mới",
    T4: "Hẹn Đón Giao Thừa",
    T5: "Khoảnh Khắc Giao Thừa",
    T6: "Chúc năm mới rộn ràng, may mắn ngập tràn.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('lunarNewYear'),
};
export default function TetFirecrackerRed({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="badge" art={{ hero: <Firecrackers />, divider: <Confetti />, closing: <Firecrackers />, fall: <Bit />, placeholder: <Firecrackers /> }} />;
}