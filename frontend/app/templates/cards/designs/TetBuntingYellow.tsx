'use client';
import { type DesignProps, CardPage } from '../Card';
import { Firecrackers } from '../art/lunarNewYear';
import { cardLabels, sampleFor } from '../copy';
import { Bit, Bunting } from '../art/common';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/TetBuntingYellow.css',
  bodyClass: 'TetBuntingYellow',
  product: 'lunarNewYear',
  texts: {
    Greeting: "Tết Đến Rồi",
    T1: "Phố Phường Rộn Rã, Đón Tết Thật Vui",
    T2: "Lời Chúc Năm Mới",
    T4: "Hẹn Đi Chơi Tết",
    T5: "Tết Vui Rộn Ràng",
    T6: "Chúc năm mới vui hết nấc, cười thật nhiều.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('lunarNewYear'),
};
export default function TetBuntingYellow({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="ticket" art={{ hero: <Firecrackers />, divider: <Bunting />, closing: <Firecrackers />, fall: <Bit />, placeholder: <Firecrackers /> }} />;
}