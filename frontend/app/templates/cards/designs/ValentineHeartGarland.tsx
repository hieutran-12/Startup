'use client';
import { HeartCluster, HeartGarland } from '../art/valentine';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
import { Heart } from '../art/common';
export const meta: CardMeta = {
  css: '/templates/styles/ValentineHeartGarland.css',
  bodyClass: 'ValentineHeartGarland',
  product: 'valentine',
  texts: {
    Greeting: "Love Is In The Air",
    T1: "Ngày Của Hai Đứa Mình",
    T2: "Lời Nhắn Yêu Thương",
    T3: "Đã Yêu Nhau",
    T4: "Hẹn Hò Valentine",
    T5: "Chuyện Hai Đứa",
    T6: "Mỗi ngày bên em đều là ngày lễ.",
  },
  labels: cardLabels(true),
  sample: () => sampleFor('valentine'),
};
export default function ValentineHeartGarland({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="tape" art={{ hero: <HeartGarland />, divider: <HeartGarland />, closing: <HeartCluster />, fall: <Heart />, placeholder: <Heart /> }} />;
}