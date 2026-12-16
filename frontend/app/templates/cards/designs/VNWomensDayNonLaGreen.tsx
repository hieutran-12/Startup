'use client';
import { type DesignProps, CardPage } from '../Card';
import { NonLa } from '../art/vietnameseWomensDay';
import { cardLabels, sampleFor } from '../copy';
import { Leaves } from '../art/common';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/VNWomensDayNonLaGreen.css',
  bodyClass: 'VNWomensDayNonLaGreen',
  product: 'vietnameseWomensDay',
  texts: {
    Greeting: "Chúc Mừng 20/10",
    T1: "Gửi Người Con Gái Việt Nam Dịu Dàng",
    T2: "Lời Thương Gửi Em",
    T4: "Lời Hẹn",
    T5: "Những Ngày Bình Dị",
    T6: "Em đẹp nhất là khi được là chính mình.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('vietnameseWomensDay'),
};
export default function VNWomensDayNonLaGreen({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="arch" art={{ hero: <NonLa />, divider: <Leaves />, closing: <NonLa />, placeholder: <NonLa /> }} />;
}