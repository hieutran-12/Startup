'use client';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import { Dash, Heart } from '../art/common';
import { Forever } from '../art/valentine';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/ValentineForeverLilac.css',
  bodyClass: 'ValentineForeverLilac',
  product: 'valentine',
  texts: {
    Greeting: "Forever & Always",
    T1: "Mãi Mãi Là Em",
    T2: "Lời Hứa",
    T3: "Bên Nhau",
    T4: "Hẹn Em",
    T5: "Chúng Ta",
    T6: "Mãi mãi không phải là một lời hứa, mà là lựa chọn mỗi ngày.",
  },
  labels: cardLabels(true),
  sample: () => sampleFor('valentine'),
};
export default function ValentineForeverLilac({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="offset" art={{ hero: <Forever />, divider: <Dash />, closing: <Forever />, placeholder: <Heart /> }} />;
}