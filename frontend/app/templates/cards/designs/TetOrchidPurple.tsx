'use client';
import { Corner, Flourish, Orchid } from '../art/common';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/TetOrchidPurple.css',
  bodyClass: 'TetOrchidPurple',
  product: 'lunarNewYear',
  texts: {
    Greeting: "Xuân Như Ý",
    T1: "Lan Nở Đón Xuân, Chúc Điều Tốt Đẹp",
    T2: "Lời Chúc Trân Trọng",
    T4: "Hẹn Gặp Đầu Năm",
    T5: "Sắc Xuân",
    T6: "Kính chúc một năm mới thịnh vượng, an khang.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('lunarNewYear'),
};
export default function TetOrchidPurple({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="oval" art={{ hero: <Orchid />, divider: <Flourish />, closing: <Orchid />, corner: <Corner />, placeholder: <Orchid /> }} />;
}