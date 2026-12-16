'use client';
import { Leaves, Petal, Sunflower } from '../art/common';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/ValentineSunflowerLove.css',
  bodyClass: 'ValentineSunflowerLove',
  product: 'valentine',
  texts: {
    Greeting: "You Are My Sunshine",
    T1: "Em Là Ánh Nắng Của Anh",
    T2: "Lời Thương",
    T3: "Những Ngày Nắng Bên Nhau",
    T4: "Hẹn Em",
    T5: "Những Ngày Rực Rỡ",
    T6: "Như hướng dương luôn hướng về mặt trời, anh luôn hướng về em.",
  },
  labels: cardLabels(true),
  sample: () => sampleFor('valentine'),
};
export default function ValentineSunflowerLove({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="heart" art={{ hero: <Sunflower />, divider: <Leaves />, closing: <Sunflower />, fall: <Petal />, placeholder: <Sunflower /> }} />;
}