'use client';
import { Bow, Heart, HeartLine } from '../art/common';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/ValentineHeartPink.css',
  bodyClass: 'ValentineHeartPink',
  product: 'valentine',
  texts: {
    Greeting: "Be My Valentine",
    T1: "Yêu Em Nhiều Lắm",
    T2: "Lời Thương",
    T3: "Mình Đã Yêu Nhau",
    T4: "Đi Hẹn Hò Nhé",
    T5: "Ảnh Hai Đứa",
    T6: "Cảm ơn em đã là Valentine của anh.",
  },
  labels: cardLabels(true),
  sample: () => sampleFor('valentine'),
};
export default function ValentineHeartPink({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="badge" art={{ hero: <HeartLine />, divider: <HeartLine />, closing: <Bow />, fall: <Heart />, placeholder: <Heart /> }} />;
}