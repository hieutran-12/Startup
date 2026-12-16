'use client';
import { type DesignProps, CardPage } from '../Card';
import { Heart, HeartLine } from '../art/common';
import { cardLabels, sampleFor } from '../copy';
import { Mugs } from '../art/valentine';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/ValentineCoffeeCream.css',
  bodyClass: 'ValentineCoffeeCream',
  product: 'valentine',
  texts: {
    Greeting: "Coffee Date?",
    T1: "Mình Đi Cà Phê Nhé Em",
    T2: "Lời Rủ Rê",
    T3: "Bao Ly Cà Phê Cùng Nhau",
    T4: "Hẹn Em Ở Quán Quen",
    T5: "Những Buổi Hẹn",
    T6: "Cà phê có đắng, có em là ngọt.",
  },
  labels: cardLabels(true),
  sample: () => sampleFor('valentine'),
};
export default function ValentineCoffeeCream({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="ticket" art={{ hero: <Mugs />, divider: <HeartLine />, closing: <Mugs />, fall: <Heart />, placeholder: <Mugs /> }} />;
}