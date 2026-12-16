'use client';
import { type DesignProps, CardPage } from '../Card';
import { Heart, HeartLine } from '../art/common';
import { cardLabels, sampleFor } from '../copy';
import { LoveBirds } from '../art/valentine';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/ValentineLoveBirdsPink.css',
  bodyClass: 'ValentineLoveBirdsPink',
  product: 'valentine',
  texts: {
    Greeting: "Two Of Us",
    T1: "Hai Đứa Mình Dính Nhau Mãi Nhé",
    T2: "Lời Thương",
    T3: "Đã Chung Đôi",
    T4: "Hẹn Em",
    T5: "Tổ Ấm Nhỏ",
    T6: "Như đôi chim nhỏ, mình chẳng rời nhau.",
  },
  labels: cardLabels(true),
  sample: () => sampleFor('valentine'),
};
export default function ValentineLoveBirdsPink({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="scallop" art={{ hero: <LoveBirds />, divider: <HeartLine />, closing: <LoveBirds />, fall: <Heart />, placeholder: <LoveBirds /> }} />;
}