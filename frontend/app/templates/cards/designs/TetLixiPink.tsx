'use client';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import { Confetti, Star } from '../art/common';
import { Lixi } from '../art/lunarNewYear';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/TetLixiPink.css',
  bodyClass: 'TetLixiPink',
  product: 'lunarNewYear',
  texts: {
    Greeting: "Mừng Tuổi Đầu Năm",
    T1: "Lì Xì Đỏ Thắm, Năm Mới Vui Tươi",
    T2: "Lời Chúc Đáng Yêu",
    T4: "Hẹn Đi Chúc Tết",
    T5: "Đón Tết Thật Vui",
    T6: "Chúc năm mới thật nhiều niềm vui & những điều dễ thương.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('lunarNewYear'),
};
export default function TetLixiPink({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="heart" art={{ hero: <Lixi />, divider: <Confetti />, closing: <Lixi />, fall: <Star />, placeholder: <Lixi /> }} />;
}