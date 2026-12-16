'use client';
import { Dot, Flourish, Perfume, Rose } from '../art/common';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/VNWomensDayPerfumeGold.css',
  bodyClass: 'VNWomensDayPerfumeGold',
  product: 'vietnameseWomensDay',
  texts: {
    Greeting: "Pour Elle",
    T1: "Gửi Em, Người Phụ Nữ Sang Trọng",
    T2: "Lời Nhắn",
    T4: "Hẹn Em Bữa Tối",
    T5: "Khoảnh Khắc",
    T6: "Em là mùi hương anh muốn giữ mãi.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('vietnameseWomensDay'),
};
export default function VNWomensDayPerfumeGold({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="split" art={{ hero: <Perfume />, divider: <Flourish />, closing: <Rose />, fall: <Dot />, placeholder: <Perfume /> }} />;
}