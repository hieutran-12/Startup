'use client';
import { Dash, HandMirror, Heart } from '../art/common';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/WomensDayMirrorRose.css',
  bodyClass: 'WomensDayMirrorRose',
  product: 'womensDay',
  texts: {
    Greeting: "Love Yourself",
    T1: "Bạn Xinh Đẹp Theo Cách Của Riêng Mình",
    T2: "Lời Nhắn",
    T4: "Hẹn Gặp",
    T5: "Những Khoảnh Khắc Tỏa Sáng",
    T6: "Hãy luôn yêu thương chính mình nhé.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('womensDay'),
};
export default function WomensDayMirrorRose({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="offset" art={{ hero: <HandMirror />, divider: <Dash />, closing: <HandMirror />, fall: <Heart />, placeholder: <HandMirror /> }} />;
}