'use client';
import { type DesignProps, CardPage } from '../Card';
import { Heart, HeartLine } from '../art/common';
import { cardLabels, sampleFor } from '../copy';
import { Cherries } from '../art/valentine';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/ValentineCherryPink.css',
  bodyClass: 'ValentineCherryPink',
  product: 'valentine',
  texts: {
    Greeting: "Sweet Pair",
    T1: "Mình Là Một Cặp Đôi Ngọt Ngào",
    T2: "Lời Nhắn",
    T3: "Đã Bên Nhau",
    T4: "Buổi Picnic Của Hai Đứa",
    T5: "Chuyện Hai Đứa",
    T6: "Như cặp anh đào, mình luôn chung một cuống.",
  },
  labels: cardLabels(true),
  sample: () => sampleFor('valentine'),
};
export default function ValentineCherryPink({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="polaroid" art={{ hero: <Cherries />, divider: <HeartLine />, closing: <Cherries />, fall: <Heart />, placeholder: <Cherries /> }} />;
}