'use client';
import { HeartBalloons, HeartCluster } from '../art/valentine';
import { type DesignProps, CardPage } from '../Card';
import { Heart, HeartLine } from '../art/common';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/ValentineBalloonPastel.css',
  bodyClass: 'ValentineBalloonPastel',
  product: 'valentine',
  texts: {
    Greeting: "Up In The Air",
    T1: "Yêu Em Bay Bổng Như Bóng Bay",
    T2: "Lời Nhắn Dễ Thương",
    T3: "Đã Yêu Nhau",
    T4: "Hẹn Hò Thôi",
    T5: "Chuyện Hai Đứa",
    T6: "Bên em, anh thấy mình nhẹ bẫng như bay.",
  },
  labels: cardLabels(true),
  sample: () => sampleFor('valentine'),
};
export default function ValentineBalloonPastel({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="ring" art={{ hero: <HeartBalloons />, divider: <HeartLine />, closing: <HeartCluster />, fall: <Heart />, placeholder: <Heart /> }} />;
}