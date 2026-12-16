'use client';
import { type DesignProps, CardPage } from '../Card';
import { CallaLily, Dash } from '../art/common';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/VNWomensDayCallaGreen.css',
  bodyClass: 'VNWomensDayCallaGreen',
  product: 'vietnameseWomensDay',
  texts: {
    Greeting: "For Her",
    T1: "Gửi Em, Thanh Lịch & Hiện Đại",
    T2: "Vài Dòng Cho Em",
    T4: "Hẹn Gặp",
    T5: "Album",
    T6: "Chúc em luôn tự tin trên con đường mình chọn.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('vietnameseWomensDay'),
};
export default function VNWomensDayCallaGreen({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="split" art={{ hero: <CallaLily />, divider: <Dash />, closing: <CallaLily />, placeholder: <CallaLily /> }} />;
}