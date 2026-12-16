'use client';
import { type DesignProps, CardPage } from '../Card';
import { Heart, HeartLine } from '../art/common';
import { cardLabels, sampleFor } from '../copy';
import { Mugs } from '../art/valentine';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/ValentineCoffeeMint.css',
  bodyClass: 'ValentineCoffeeMint',
  product: 'valentine',
  texts: {
    Greeting: "Brew Love",
    T1: "Cuối Tuần Mình Đi Cà Phê Nhé",
    T2: "Lời Rủ Rê",
    T3: "Bao Ly Cà Phê Cùng Nhau",
    T4: "Hẹn Em Ở Quán Quen",
    T5: "Những Buổi Hẹn",
    T6: "Ly cà phê nào có em cũng ngọt.",
  },
  labels: cardLabels(true),
  sample: () => sampleFor('valentine'),
};
export default function ValentineCoffeeMint({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="ticket" art={{ hero: <Mugs />, divider: <HeartLine />, closing: <Mugs />, fall: <Heart />, placeholder: <Mugs /> }} />;
}