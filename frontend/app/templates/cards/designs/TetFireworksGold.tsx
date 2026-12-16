'use client';
import { type DesignProps, CardPage } from '../Card';
import { Fireworks } from '../art/lunarNewYear';
import { cardLabels, sampleFor } from '../copy';
import { Flourish, Star } from '../art/common';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/TetFireworksGold.css',
  bodyClass: 'TetFireworksGold',
  product: 'lunarNewYear',
  texts: {
    Greeting: "Countdown",
    T1: "Ba, Hai, Một... Chúc Mừng Năm Mới",
    T2: "Lời Chúc Năm Mới",
    T4: "Hẹn Đếm Ngược Giao Thừa",
    T5: "Đêm Giao Thừa",
    T6: "Chúc năm mới bùng nổ niềm vui & thành công.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('lunarNewYear'),
};
export default function TetFireworksGold({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="film" art={{ hero: <Fireworks />, divider: <Flourish />, closing: <Fireworks />, fall: <Star />, placeholder: <Fireworks /> }} />;
}