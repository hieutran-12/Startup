'use client';
import { Blossom, MaiBranch } from '../art/lunarNewYear';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import { Leaves } from '../art/common';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/TetMaiJade.css',
  bodyClass: 'TetMaiJade',
  product: 'lunarNewYear',
  texts: {
    Greeting: "Xuân Tươi",
    T1: "Vườn Mai Nở Rộ, Đón Xuân An Lành",
    T2: "Lời Chúc Xuân",
    T4: "Hẹn Về Thăm Vườn",
    T5: "Khu Vườn Mùa Xuân",
    T6: "Chúc năm mới tươi tắn, an lành như vườn mai trổ bông.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('lunarNewYear'),
};
export default function TetMaiJade({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="diamond" art={{ hero: <MaiBranch />, divider: <Leaves />, closing: <MaiBranch />, fall: <Blossom />, placeholder: <MaiBranch /> }} />;
}