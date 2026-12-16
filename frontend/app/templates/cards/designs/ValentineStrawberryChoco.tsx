'use client';
import { type DesignProps, CardPage } from '../Card';
import { Heart, HeartLine } from '../art/common';
import { cardLabels, sampleFor } from '../copy';
import { Strawberry } from '../art/valentine';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/ValentineStrawberryChoco.css',
  bodyClass: 'ValentineStrawberryChoco',
  product: 'valentine',
  texts: {
    Greeting: "Berry Sweet",
    T1: "Ngọt Như Dâu Tây Nhúng Chocolate",
    T2: "Vị Ngọt Gửi Em",
    T3: "Những Ngày Ngọt Ngào",
    T4: "Hẹn Em",
    T5: "Album Ngọt Ngào",
    T6: "Em là vị ngọt nhất anh từng nếm.",
  },
  labels: cardLabels(true),
  sample: () => sampleFor('valentine'),
};
export default function ValentineStrawberryChoco({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="heart" art={{ hero: <Strawberry />, divider: <HeartLine />, closing: <Strawberry />, fall: <Heart />, placeholder: <Strawberry /> }} />;
}