'use client';
import { Corner, Flourish, Star } from '../art/common';
import { type DesignProps, CardPage } from '../Card';
import { TetLanterns } from '../art/lunarNewYear';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/TetLanternNight.css',
  bodyClass: 'TetLanternNight',
  product: 'lunarNewYear',
  texts: {
    Greeting: "Đêm Giao Thừa",
    T1: "Đèn Hoa Rực Rỡ, Đón Chào Năm Mới",
    T2: "Lời Chúc Giao Thừa",
    T4: "Hẹn Đón Năm Mới",
    T5: "Phút Giây Giao Thừa",
    T6: "Chúc năm mới an khang, mọi điều như ý.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('lunarNewYear'),
};
export default function TetLanternNight({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="gate" art={{ hero: <TetLanterns />, divider: <Flourish />, closing: <TetLanterns />, fall: <Star />, corner: <Corner />, placeholder: <TetLanterns /> }} />;
}