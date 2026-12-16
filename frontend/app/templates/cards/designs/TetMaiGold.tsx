'use client';
import { Blossom, MaiBranch } from '../art/lunarNewYear';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import { Leaves } from '../art/common';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/TetMaiGold.css',
  bodyClass: 'TetMaiGold',
  product: 'lunarNewYear',
  texts: {
    Greeting: "Xuân Về Trên Mọi Nhà",
    T1: "Mai Vàng Nở Rộ, Chúc Xuân Như Ý",
    T2: "Lời Chúc Xuân",
    T4: "Hẹn Du Xuân",
    T5: "Sắc Xuân Bên Nhau",
    T6: "Chúc năm mới rực rỡ như sắc mai vàng.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('lunarNewYear'),
};
export default function TetMaiGold({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="arch" art={{ hero: <MaiBranch />, divider: <Leaves />, closing: <MaiBranch />, fall: <Blossom />, placeholder: <MaiBranch /> }} />;
}