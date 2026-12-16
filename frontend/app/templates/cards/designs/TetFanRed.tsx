'use client';
import { AuspiciousCloud, Fan } from '../art/common';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import { Blossom } from '../art/lunarNewYear';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/TetFanRed.css',
  bodyClass: 'TetFanRed',
  product: 'lunarNewYear',
  texts: {
    Greeting: "Xuân Duyên Dáng",
    T1: "Quạt Hoa Đón Xuân, Chúc Điều An Lành",
    T2: "Lời Chúc Đầu Xuân",
    T4: "Hẹn Du Xuân",
    T5: "Áo Mới Ngày Xuân",
    T6: "Chúc năm mới duyên dáng, vui tươi.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('lunarNewYear'),
};
export default function TetFanRed({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="diamond" art={{ hero: <Fan />, divider: <AuspiciousCloud />, closing: <Fan />, fall: <Blossom />, placeholder: <Fan /> }} />;
}