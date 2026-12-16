'use client';
import { Blossom, MaiBranch } from '../art/lunarNewYear';
import { AuspiciousCloud, Corner } from '../art/common';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/TetMaiRed.css',
  bodyClass: 'TetMaiRed',
  product: 'lunarNewYear',
  texts: {
    Greeting: "Cung Chúc Tân Xuân",
    T1: "Mai Vàng Khoe Sắc, Xuân Sang Phú Quý",
    T2: "Lời Chúc Phú Quý",
    T4: "Hẹn Chúc Tết",
    T5: "Sắc Mai Ngày Tết",
    T6: "Chúc năm mới phú quý, vàng son rực rỡ.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('lunarNewYear'),
};
export default function TetMaiRed({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="arch" art={{ hero: <MaiBranch />, divider: <AuspiciousCloud />, closing: <MaiBranch />, fall: <Blossom />, corner: <Corner />, placeholder: <MaiBranch /> }} />;
}