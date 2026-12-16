'use client';
import { type DesignProps, CardPage } from '../Card';
import { Butterfly, Leaves } from '../art/common';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/WomensDayButterflyMint.css',
  bodyClass: 'WomensDayButterflyMint',
  product: 'womensDay',
  texts: {
    Greeting: "Happy Women's Day",
    T1: "Chúc Bạn Bay Cao, Bay Xa",
    T2: "Lời Nhắn Nhẹ Nhàng",
    T4: "Hẹn Gặp Bạn",
    T5: "Những Ngày Rực Rỡ",
    T6: "Chúc bạn luôn tự do & rực rỡ như cánh bướm.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('womensDay'),
};
export default function WomensDayButterflyMint({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="stamp" art={{ hero: <Butterfly />, divider: <Leaves />, closing: <Butterfly />, fall: <Butterfly />, placeholder: <Butterfly /> }} />;
}