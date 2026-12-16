'use client';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import { Camellia, Dash } from '../art/common';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/WomensDayCamelliaNoir.css',
  bodyClass: 'WomensDayCamelliaNoir',
  product: 'womensDay',
  texts: {
    Greeting: "Mademoiselle",
    T1: "Gửi Người Phụ Nữ Kiêu Hãnh",
    T2: "Vài Lời Gửi Bạn",
    T4: "Hẹn Gặp",
    T5: "Khoảnh Khắc",
    T6: "Hãy luôn là chính mình, thật kiêu hãnh & tự do.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('womensDay'),
};
export default function WomensDayCamelliaNoir({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="split" art={{ hero: <Camellia />, divider: <Dash />, closing: <Camellia />, placeholder: <Camellia /> }} />;
}