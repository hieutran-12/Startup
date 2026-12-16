'use client';
import { Apricot } from '../art/vietnameseWomensDay';
import { type DesignProps, CardPage } from '../Card';
import { Flourish, Petal } from '../art/common';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/VNWomensDayApricotYellow.css',
  bodyClass: 'VNWomensDayApricotYellow',
  product: 'vietnameseWomensDay',
  texts: {
    Greeting: "Chúc Mừng 20/10",
    T1: "Gửi Em Sắc Mai Vàng Rực Rỡ",
    T2: "Lời Chúc",
    T4: "Hẹn Em",
    T5: "Những Ngày Rực Rỡ",
    T6: "Chúc em luôn rạng rỡ như sắc mai vàng.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('vietnameseWomensDay'),
};
export default function VNWomensDayApricotYellow({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="ring" art={{ hero: <Apricot />, divider: <Flourish />, closing: <Apricot />, fall: <Petal />, placeholder: <Apricot /> }} />;
}