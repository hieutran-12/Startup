'use client';
import { type DesignProps, CardPage } from '../Card';
import { Dash, Dot, Perfume } from '../art/common';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/WomensDayPerfumeLilac.css',
  bodyClass: 'WomensDayPerfumeLilac',
  product: 'womensDay',
  texts: {
    Greeting: "Signature Scent",
    T1: "Gửi Người Có Mùi Hương Riêng",
    T2: "Lời Nhắn",
    T4: "Hẹn Gặp",
    T5: "Khoảnh Khắc",
    T6: "Mỗi người phụ nữ là một mùi hương không thể thay thế.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('womensDay'),
};
export default function WomensDayPerfumeLilac({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="diamond" art={{ hero: <Perfume />, divider: <Dash />, closing: <Perfume />, fall: <Dot />, placeholder: <Perfume /> }} />;
}