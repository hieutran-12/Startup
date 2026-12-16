'use client';
import { type DesignProps, CardPage } from '../Card';
import { Heart, HeartLine } from '../art/common';
import { cardLabels, sampleFor } from '../copy';
import { Cherries } from '../art/valentine';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/ValentineCherryRed.css',
  bodyClass: 'ValentineCherryRed',
  product: 'valentine',
  texts: {
    Greeting: "Perfect Pair",
    T1: "Mình Là Một Cặp Hoàn Hảo",
    T2: "Lời Nhắn Cho Em",
    T3: "Đã Bên Nhau",
    T4: "Buổi Picnic Của Hai Đứa",
    T5: "Chuyện Hai Đứa",
    T6: "Như cặp anh đào, mình luôn có nhau.",
  },
  labels: cardLabels(true),
  sample: () => sampleFor('valentine'),
};
export default function ValentineCherryRed({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="stamp" art={{ hero: <Cherries />, divider: <HeartLine />, closing: <Cherries />, fall: <Heart />, placeholder: <Cherries /> }} />;
}