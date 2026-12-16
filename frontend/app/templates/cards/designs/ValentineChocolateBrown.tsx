'use client';
import { Bow, Heart, HeartLine } from '../art/common';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import { Chocolates } from '../art/valentine';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/ValentineChocolateBrown.css',
  bodyClass: 'ValentineChocolateBrown',
  product: 'valentine',
  texts: {
    Greeting: "Sweet Valentine",
    T1: "Ngọt Ngào Như Chocolate",
    T2: "Vị Ngọt Gửi Em",
    T3: "Những Ngày Ngọt Ngào",
    T4: "Hẹn Em",
    T5: "Album Ngọt Ngào",
    T6: "Chocolate có đắng, nhưng tình anh thì ngọt mãi.",
  },
  labels: cardLabels(true),
  sample: () => sampleFor('valentine'),
};
export default function ValentineChocolateBrown({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="polaroid" art={{ hero: <Chocolates />, divider: <HeartLine />, closing: <Bow />, fall: <Heart />, placeholder: <Chocolates /> }} />;
}