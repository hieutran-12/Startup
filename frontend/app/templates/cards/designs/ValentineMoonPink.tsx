'use client';
import { Constellation, Moon, Star } from '../art/common';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/ValentineMoonPink.css',
  bodyClass: 'ValentineMoonPink',
  product: 'valentine',
  texts: {
    Greeting: "Pink Sky",
    T1: "Yêu Em Từ Hoàng Hôn Đến Bình Minh",
    T2: "Lời Thì Thầm",
    T3: "Đã Cùng Ngắm Trăng",
    T4: "Hẹn Em Chiều Nay",
    T5: "Những Buổi Chiều",
    T6: "Mỗi hoàng hôn bên em đều đẹp nhất.",
  },
  labels: cardLabels(true),
  sample: () => sampleFor('valentine'),
};
export default function ValentineMoonPink({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="blob" art={{ hero: <Moon />, divider: <Constellation />, closing: <Moon />, fall: <Star />, placeholder: <Star /> }} />;
}