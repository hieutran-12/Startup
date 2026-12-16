'use client';
import { type DesignProps, CardPage } from '../Card';
import { Heart, HeartLine } from '../art/common';
import { cardLabels, sampleFor } from '../copy';
import { Camera } from '../art/valentine';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/ValentineCameraRetro.css',
  bodyClass: 'ValentineCameraRetro',
  product: 'valentine',
  texts: {
    Greeting: "Say Cheese",
    T1: "Những Khung Hình Có Em",
    T2: "Lời Nhắn Sau Ống Kính",
    T3: "Đã Chụp Cùng Nhau",
    T4: "Hẹn Em Đi Chụp Ảnh",
    T5: "Cuộn Phim Của Hai Đứa",
    T6: "Mọi khung hình đẹp nhất đều có em.",
  },
  labels: cardLabels(true),
  sample: () => sampleFor('valentine'),
};
export default function ValentineCameraRetro({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="tape" art={{ hero: <Camera />, divider: <HeartLine />, closing: <Camera />, fall: <Heart />, placeholder: <Camera /> }} />;
}