'use client';
import { Blossom, Kumquat } from '../art/lunarNewYear';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import { Confetti } from '../art/common';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/TetPastelMint.css',
  bodyClass: 'TetPastelMint',
  product: 'lunarNewYear',
  texts: {
    Greeting: "Hello Spring",
    T1: "Xuân Tươi Mát, Năm Mới Thật Xinh",
    T2: "Lời Chúc Năm Mới",
    T4: "Hẹn Đi Chơi Xuân",
    T5: "Xuân Xinh Xắn",
    T6: "Chúc năm mới tươi mát, vui vẻ & thật xinh.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('lunarNewYear'),
};
export default function TetPastelMint({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="stack" art={{ hero: <Kumquat />, divider: <Confetti />, closing: <Kumquat />, fall: <Blossom />, placeholder: <Kumquat /> }} />;
}