'use client';
import { Flourish, Heart, Star } from '../art/common';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import { Forever } from '../art/valentine';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/ValentineForeverGold.css',
  bodyClass: 'ValentineForeverGold',
  product: 'valentine',
  texts: {
    Greeting: "Infinity",
    T1: "Yêu Em Đến Vô Cùng",
    T2: "Lời Hứa",
    T3: "Đã Cùng Nhau",
    T4: "Hẹn Em",
    T5: "Chúng Ta",
    T6: "Không có điểm dừng cho tình yêu này.",
  },
  labels: cardLabels(true),
  sample: () => sampleFor('valentine'),
};
export default function ValentineForeverGold({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="hexagon" art={{ hero: <Forever />, divider: <Flourish />, closing: <Forever />, fall: <Star />, placeholder: <Heart /> }} />;
}