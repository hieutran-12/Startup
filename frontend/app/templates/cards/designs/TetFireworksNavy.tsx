'use client';
import { type DesignProps, CardPage } from '../Card';
import { Constellation, Star } from '../art/common';
import { Fireworks } from '../art/lunarNewYear';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/TetFireworksNavy.css',
  bodyClass: 'TetFireworksNavy',
  product: 'lunarNewYear',
  texts: {
    Greeting: "Happy New Year",
    T1: "Pháo Hoa Rực Sáng, Năm Mới Rạng Ngời",
    T2: "Lời Chúc Năm Mới",
    T4: "Hẹn Xem Pháo Hoa",
    T5: "Khoảnh Khắc Rực Rỡ",
    T6: "Chúc năm mới rạng rỡ như pháo hoa đêm giao thừa.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('lunarNewYear'),
};
export default function TetFireworksNavy({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="ring" art={{ hero: <Fireworks />, divider: <Constellation />, closing: <Fireworks />, fall: <Star />, placeholder: <Fireworks /> }} />;
}