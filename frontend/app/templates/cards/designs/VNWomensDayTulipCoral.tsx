'use client';
import { Leaves, Petal, Tulip } from '../art/common';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/VNWomensDayTulipCoral.css',
  bodyClass: 'VNWomensDayTulipCoral',
  product: 'vietnameseWomensDay',
  texts: {
    Greeting: "Hello 20/10",
    T1: "Gửi Em Một Nhành Tulip",
    T2: "Lời Nhắn Rực Rỡ",
    T4: "Hẹn Em",
    T5: "Những Ngày Tươi Vui",
    T6: "Chúc em luôn rực rỡ & tràn đầy năng lượng.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('vietnameseWomensDay'),
};
export default function VNWomensDayTulipCoral({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="ticket" art={{ hero: <Tulip />, divider: <Leaves />, closing: <Tulip />, fall: <Petal />, placeholder: <Tulip /> }} />;
}