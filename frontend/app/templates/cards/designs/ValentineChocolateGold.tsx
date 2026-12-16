'use client';
import { Corner, Flourish, Heart } from '../art/common';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import { Chocolates } from '../art/valentine';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/ValentineChocolateGold.css',
  bodyClass: 'ValentineChocolateGold',
  product: 'valentine',
  texts: {
    Greeting: "Sweet & Bitter",
    T1: "Đậm Đà Như Chocolate",
    T2: "Lời Ngọt Ngào",
    T3: "Những Năm Tháng Bên Nhau",
    T4: "Hẹn Em",
    T5: "Kỷ Niệm",
    T6: "Có đắng có ngọt, nhưng luôn là chúng ta.",
  },
  labels: cardLabels(true),
  sample: () => sampleFor('valentine'),
};
export default function ValentineChocolateGold({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="frame" art={{ hero: <Chocolates />, divider: <Flourish />, closing: <Chocolates />, fall: <Heart />, corner: <Corner />, placeholder: <Chocolates /> }} />;
}