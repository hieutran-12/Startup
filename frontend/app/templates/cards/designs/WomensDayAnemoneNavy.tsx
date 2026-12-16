'use client';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import { Anemone } from '../art/womensDay';
import type { CardMeta } from '../kit';
import { Dash } from '../art/common';
export const meta: CardMeta = {
  css: '/templates/styles/WomensDayAnemoneNavy.css',
  bodyClass: 'WomensDayAnemoneNavy',
  product: 'womensDay',
  texts: {
    Greeting: "Mademoiselle",
    T1: "Gửi Người Phụ Nữ Bí Ẩn & Cuốn Hút",
    T2: "Vài Lời Gửi Bạn",
    T4: "Hẹn Gặp",
    T5: "Khoảnh Khắc",
    T6: "Chúc bạn luôn cuốn hút theo cách riêng của mình.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('womensDay'),
};
export default function WomensDayAnemoneNavy({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="oval" art={{ hero: <Anemone />, divider: <Dash />, closing: <Anemone />, placeholder: <Anemone /> }} />;
}