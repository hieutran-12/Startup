'use client';
import { Dot, Flourish, HandMirror } from '../art/common';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/VNWomensDayMirrorGold.css',
  bodyClass: 'VNWomensDayMirrorGold',
  product: 'vietnameseWomensDay',
  texts: {
    Greeting: "Mirror, Mirror",
    T1: "Gửi Em, Cô Gái Đẹp Nhất Trong Gương",
    T2: "Lời Nhắn",
    T4: "Hẹn Em",
    T5: "Khoảnh Khắc",
    T6: "Trong mắt anh, em luôn là người đẹp nhất.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('vietnameseWomensDay'),
};
export default function VNWomensDayMirrorGold({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="stamp" art={{ hero: <HandMirror />, divider: <Flourish />, closing: <HandMirror />, fall: <Dot />, placeholder: <HandMirror /> }} />;
}