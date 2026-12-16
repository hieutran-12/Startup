'use client';
import { type DesignProps, CardPage } from '../Card';
import { BanhChung } from '../art/lunarNewYear';
import { cardLabels, sampleFor } from '../copy';
import { Dash, Dot } from '../art/common';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/TetBanhChungKraft.css',
  bodyClass: 'TetBanhChungKraft',
  product: 'lunarNewYear',
  texts: {
    Greeting: "Tết Nhà Mình",
    T1: "Cả Nhà Quây Quần, Gói Bánh Đón Xuân",
    T2: "Lời Chúc Gia Đình",
    T4: "Hẹn Về Gói Bánh",
    T5: "Đêm Canh Nồi Bánh",
    T6: "Tết là khi cả nhà được ở bên nhau.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('lunarNewYear'),
};
export default function TetBanhChungKraft({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="tape" art={{ hero: <BanhChung />, divider: <Dash />, closing: <BanhChung />, fall: <Dot />, placeholder: <BanhChung /> }} />;
}