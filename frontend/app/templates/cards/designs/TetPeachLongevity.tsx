'use client';
import { AuspiciousCloud, Corner, Peach } from '../art/common';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/TetPeachLongevity.css',
  bodyClass: 'TetPeachLongevity',
  product: 'lunarNewYear',
  texts: {
    Greeting: "Phúc Lộc Thọ",
    T1: "Kính Chúc Ông Bà Sống Lâu Trăm Tuổi",
    T2: "Lời Chúc Thọ",
    T4: "Hẹn Về Mừng Thọ",
    T5: "Ảnh Gia Đình",
    T6: "Con cháu kính chúc ông bà phúc như Đông Hải, thọ tỷ Nam Sơn.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('lunarNewYear'),
};
export default function TetPeachLongevity({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="badge" art={{ hero: <Peach />, divider: <AuspiciousCloud />, closing: <Peach />, corner: <Corner />, placeholder: <Peach /> }} />;
}