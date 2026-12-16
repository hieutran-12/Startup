'use client';
import { type DesignProps, CardPage } from '../Card';
import { HeartLine, Phin } from '../art/common';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/VNWomensDayPhinCream.css',
  bodyClass: 'VNWomensDayPhinCream',
  product: 'vietnameseWomensDay',
  texts: {
    Greeting: "Chào Buổi Sáng",
    T1: "Mỗi Sáng Có Em Là Đủ",
    T2: "Lời Nhắn",
    T4: "Hẹn Em Ở Quán Quen",
    T5: "Những Buổi Sáng Bên Nhau",
    T6: "Cà phê có đắng, có em là ngọt.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('vietnameseWomensDay'),
};
export default function VNWomensDayPhinCream({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="polaroid" art={{ hero: <Phin />, divider: <HeartLine />, closing: <Phin />, placeholder: <Phin /> }} />;
}