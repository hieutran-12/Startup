'use client';
import { type DesignProps, CardPage } from '../Card';
import { TetLanterns } from '../art/lunarNewYear';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
import { Dash } from '../art/common';
export const meta: CardMeta = {
  css: '/templates/styles/TetModernRed.css',
  bodyClass: 'TetModernRed',
  product: 'lunarNewYear',
  texts: {
    Greeting: "Tết 2.0",
    T1: "Năm Mới, Năng Lượng Mới",
    T2: "Gửi Bạn Đôi Lời",
    T4: "Hẹn Đi Chơi Tết",
    T5: "Tết Của Tụi Mình",
    T6: "Chúc năm mới bứt phá, sống thật rực rỡ.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('lunarNewYear'),
};
export default function TetModernRed({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="offset" art={{ hero: <TetLanterns />, divider: <Dash />, closing: <TetLanterns />, placeholder: <TetLanterns /> }} />;
}