'use client';
import { type DesignProps, CardPage } from '../Card';
import { Heart, HeartLine } from '../art/common';
import { HeartCluster } from '../art/valentine';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/ValentinePastelHearts.css',
  bodyClass: 'ValentinePastelHearts',
  product: 'valentine',
  texts: {
    Greeting: "You & Me",
    T1: "Mình Yêu Nhau Nhé",
    T2: "Lời Nhắn Dễ Thương",
    T3: "Đã Yêu Nhau",
    T4: "Hẹn Hò Thôi",
    T5: "Chuyện Hai Đứa",
    T6: "Mỗi ngày bên em đều là ngày Valentine.",
  },
  labels: cardLabels(true),
  sample: () => sampleFor('valentine'),
};
export default function ValentinePastelHearts({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="polaroid" art={{ hero: <HeartCluster />, divider: <HeartLine />, closing: <HeartCluster />, fall: <Heart />, placeholder: <Heart /> }} />;
}