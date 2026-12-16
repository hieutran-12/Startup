'use client';
import { type DesignProps, CardPage } from '../Card';
import { Heart, HeartLine } from '../art/common';
import { cardLabels, sampleFor } from '../copy';
import { Penguin } from '../art/christmas';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/ChristmasPenguinPink.css',
  bodyClass: 'ChristmasPenguinPink',
  product: 'christmas',
  texts: {
    Greeting: "Cold Hands, Warm Heart",
    T1: "Mùa Noel Đầu Tiên Của Hai Đứa",
    T2: "Lời Nhắn Từ Nam Cực",
    T3: "Những Ngày Đầu Bên Nhau",
    T4: "Hẹn Em Đêm Noel",
    T5: "Những Khoảnh Khắc Đáng Yêu",
    T6: "Tay lạnh nhưng tim mình ấm lắm.",
  },
  labels: cardLabels(true),
  sample: () => sampleFor('christmas'),
};
export default function ChristmasPenguinPink({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="heart" art={{ hero: <Penguin />, divider: <HeartLine />, closing: <Penguin />, fall: <Heart />, placeholder: <Penguin /> }} />;
}