'use client';
import { type DesignProps, CardPage } from '../Card';
import { HeartCluster } from '../art/valentine';
import { cardLabels, sampleFor } from '../copy';
import { Dash, Heart } from '../art/common';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/ValentineHeartBold.css',
  bodyClass: 'ValentineHeartBold',
  product: 'valentine',
  texts: {
    Greeting: "XOXO",
    T1: "Yêu Em, Thật Nhiều",
    T2: "Lời Anh Muốn Nói",
    T3: "Bên Nhau",
    T4: "Hẹn Em",
    T5: "Chúng Ta",
    T6: "Chỉ cần là em.",
  },
  labels: cardLabels(true),
  sample: () => sampleFor('valentine'),
};
export default function ValentineHeartBold({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="offset" art={{ hero: <HeartCluster />, divider: <Dash />, closing: <HeartCluster />, placeholder: <Heart /> }} />;
}