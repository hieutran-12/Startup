'use client';
import { BanhChung, Teapot } from '../art/lunarNewYear';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import { Leaves } from '../art/common';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/TetBanhChungGreen.css',
  bodyClass: 'TetBanhChungGreen',
  product: 'lunarNewYear',
  texts: {
    Greeting: "Tết Sum Vầy",
    T1: "Bánh Chưng Xanh, Tết Đoàn Viên",
    T2: "Lời Chúc Gia Đình",
    T4: "Hẹn Về Nhà Ăn Tết",
    T5: "Bên Nồi Bánh Chưng",
    T6: "Tết là để trở về, bên nhau thật lâu.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('lunarNewYear'),
};
export default function TetBanhChungGreen({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="frame" art={{ hero: <BanhChung />, divider: <Leaves />, closing: <Teapot />, placeholder: <BanhChung /> }} />;
}