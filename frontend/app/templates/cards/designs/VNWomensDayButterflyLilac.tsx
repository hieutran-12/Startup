'use client';
import { type DesignProps, CardPage } from '../Card';
import { Butterfly, Leaves } from '../art/common';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/VNWomensDayButterflyLilac.css',
  bodyClass: 'VNWomensDayButterflyLilac',
  product: 'vietnameseWomensDay',
  texts: {
    Greeting: "Hello Pretty",
    T1: "Gửi Cô Gái Đáng Yêu Nhất",
    T2: "Lời Nhắn Nhỏ Xinh",
    T4: "Hẹn Em Đi Chơi",
    T5: "Những Ngày Rực Rỡ",
    T6: "Chúc em luôn vui tươi như cánh bướm mùa xuân.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('vietnameseWomensDay'),
};
export default function VNWomensDayButterflyLilac({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="stamp" art={{ hero: <Butterfly />, divider: <Leaves />, closing: <Butterfly />, fall: <Butterfly />, placeholder: <Butterfly /> }} />;
}