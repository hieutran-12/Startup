'use client';
import { type DesignProps, CardPage } from '../Card';
import { Heart, HeartLine } from '../art/common';
import { cardLabels, sampleFor } from '../copy';
import { Macarons } from '../art/valentine';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/ValentineMacaronPastel.css',
  bodyClass: 'ValentineMacaronPastel',
  product: 'valentine',
  texts: {
    Greeting: "Sweet Paris",
    T1: "Ngọt Ngào Như Một Chiều Paris",
    T2: "Lời Nhắn Ngọt",
    T3: "Những Ngày Ngọt Ngào",
    T4: "Hẹn Em Ở Tiệm Bánh",
    T5: "Những Vị Ngọt",
    T6: "Em là vị ngọt nhất trong mọi ngày của anh.",
  },
  labels: cardLabels(true),
  sample: () => sampleFor('valentine'),
};
export default function ValentineMacaronPastel({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="polaroid" art={{ hero: <Macarons />, divider: <HeartLine />, closing: <Macarons />, fall: <Heart />, placeholder: <Macarons /> }} />;
}