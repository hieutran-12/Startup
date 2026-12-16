'use client';
import { Cloud, Heart, HeartLine } from '../art/common';
import { type DesignProps, CardPage } from '../Card';
import { HeartBalloons } from '../art/valentine';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/ValentineCloudNineBlue.css',
  bodyClass: 'ValentineCloudNineBlue',
  product: 'valentine',
  texts: {
    Greeting: "On Cloud Nine",
    T1: "Bên Em Như Ở Trên Chín Tầng Mây",
    T2: "Lời Nhắn Bay Bổng",
    T3: "Đã Bay Cùng Nhau",
    T4: "Hẹn Em",
    T5: "Những Ngày Bay Bổng",
    T6: "Yêu em là thấy mình đang bay.",
  },
  labels: cardLabels(true),
  sample: () => sampleFor('valentine'),
};
export default function ValentineCloudNineBlue({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="ring" art={{ hero: <Cloud />, divider: <HeartLine />, closing: <HeartBalloons />, fall: <Heart />, placeholder: <Heart /> }} />;
}