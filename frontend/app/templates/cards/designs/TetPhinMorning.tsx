'use client';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import { Dash, Phin } from '../art/common';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/TetPhinMorning.css',
  bodyClass: 'TetPhinMorning',
  product: 'lunarNewYear',
  texts: {
    Greeting: "Sáng Mùng Một",
    T1: "Ly Cà Phê Đầu Năm, Chúc Nhau Thong Thả",
    T2: "Đôi Lời Đầu Năm",
    T4: "Hẹn Cà Phê Đầu Xuân",
    T5: "Những Sáng Đầu Năm",
    T6: "Chúc năm mới chậm lại một chút, hạnh phúc nhiều hơn một chút.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('lunarNewYear'),
};
export default function TetPhinMorning({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="stamp" art={{ hero: <Phin />, divider: <Dash />, closing: <Phin />, placeholder: <Phin /> }} />;
}