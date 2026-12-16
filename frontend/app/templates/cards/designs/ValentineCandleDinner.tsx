'use client';
import { Dot, Flourish, Heart } from '../art/common';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import { WineGlasses } from '../art/valentine';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/ValentineCandleDinner.css',
  bodyClass: 'ValentineCandleDinner',
  product: 'valentine',
  texts: {
    Greeting: "Dinner For Two",
    T1: "Một Bữa Tối Chỉ Có Hai Ta",
    T2: "Lời Mời Của Anh",
    T3: "Đã Bên Nhau",
    T4: "Hẹn Em Bữa Tối",
    T5: "Những Bữa Tối Kỷ Niệm",
    T6: "Nâng ly vì em, vì mình, vì mãi mãi.",
  },
  labels: cardLabels(true),
  sample: () => sampleFor('valentine'),
};
export default function ValentineCandleDinner({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="oval" art={{ hero: <WineGlasses />, divider: <Flourish />, closing: <Heart />, fall: <Dot />, placeholder: <WineGlasses /> }} />;
}