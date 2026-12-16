'use client';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import { Dash, Heart } from '../art/common';
import { Camera } from '../art/valentine';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/ValentineCameraFilm.css',
  bodyClass: 'ValentineCameraFilm',
  product: 'valentine',
  texts: {
    Greeting: "Snapshots",
    T1: "Mọi Khoảnh Khắc Đều Có Em",
    T2: "Lời Nhắn Sau Ống Kính",
    T3: "Đã Chụp Cùng Nhau",
    T4: "Hẹn Em Đi Chụp Ảnh",
    T5: "Cuộn Phim Của Hai Đứa",
    T6: "Anh muốn chụp lại cả đời mình bên em.",
  },
  labels: cardLabels(true),
  sample: () => sampleFor('valentine'),
};
export default function ValentineCameraFilm({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="film" art={{ hero: <Camera />, divider: <Dash />, closing: <Camera />, fall: <Heart />, placeholder: <Camera /> }} />;
}