'use client';
import { type DesignProps, CardPage } from '../Card';
import { Heart, HeartLine } from '../art/common';
import { HeartBalloons } from '../art/valentine';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/ValentineBalloonRed.css',
  bodyClass: 'ValentineBalloonRed',
  product: 'valentine',
  texts: {
    Greeting: "Be My Valentine",
    T1: "Gửi Em Cả Bầu Trời Yêu Thương",
    T2: "Lời Yêu",
    T3: "Đã Yêu Nhau",
    T4: "Hẹn Hò Valentine",
    T5: "Chuyện Hai Đứa",
    T6: "Yêu em nhiều hơn cả những quả bóng bay này.",
  },
  labels: cardLabels(true),
  sample: () => sampleFor('valentine'),
};
export default function ValentineBalloonRed({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="arch" art={{ hero: <HeartBalloons />, divider: <HeartLine />, closing: <Heart />, fall: <Heart />, placeholder: <Heart /> }} />;
}