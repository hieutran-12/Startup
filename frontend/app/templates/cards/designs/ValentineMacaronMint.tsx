'use client';
import { type DesignProps, CardPage } from '../Card';
import { Heart, HeartLine } from '../art/common';
import { cardLabels, sampleFor } from '../copy';
import { Macarons } from '../art/valentine';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/ValentineMacaronMint.css',
  bodyClass: 'ValentineMacaronMint',
  product: 'valentine',
  texts: {
    Greeting: "Bonjour Mon Amour",
    T1: "Gửi Em Từ Tiệm Bánh Nhỏ",
    T2: "Lời Nhắn Ngọt",
    T3: "Những Ngày Ngọt Ngào",
    T4: "Hẹn Em Ở Tiệm Bánh",
    T5: "Những Vị Ngọt",
    T6: "Em ngọt ngào hơn mọi chiếc bánh.",
  },
  labels: cardLabels(true),
  sample: () => sampleFor('valentine'),
};
export default function ValentineMacaronMint({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="stamp" art={{ hero: <Macarons />, divider: <HeartLine />, closing: <Macarons />, fall: <Heart />, placeholder: <Macarons /> }} />;
}