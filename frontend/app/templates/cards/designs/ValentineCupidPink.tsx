'use client';
import { type DesignProps, CardPage } from '../Card';
import { Heart, HeartLine } from '../art/common';
import { cardLabels, sampleFor } from '../copy';
import { CupidArrow } from '../art/valentine';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/ValentineCupidPink.css',
  bodyClass: 'ValentineCupidPink',
  product: 'valentine',
  texts: {
    Greeting: "Cupid Says",
    T1: "Trúng Tiếng Sét Ái Tình",
    T2: "Lời Thú Nhận",
    T3: "Từ Lúc Trúng Tên",
    T4: "Hẹn Em",
    T5: "Khoảnh Khắc Trúng Tim",
    T6: "Mũi tên ấy, anh nguyện trúng thêm ngàn lần.",
  },
  labels: cardLabels(true),
  sample: () => sampleFor('valentine'),
};
export default function ValentineCupidPink({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="badge" art={{ hero: <CupidArrow />, divider: <HeartLine />, closing: <CupidArrow />, fall: <Heart />, placeholder: <Heart /> }} />;
}