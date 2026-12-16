'use client';
import { HeartLine, Petal, Tulip } from '../art/common';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/ValentineTulipRed.css',
  bodyClass: 'ValentineTulipRed',
  product: 'valentine',
  texts: {
    Greeting: "Perfect Love",
    T1: "Tình Yêu Trọn Vẹn Dành Cho Em",
    T2: "Lời Thương",
    T3: "Mình Đã Bên Nhau",
    T4: "Hẹn Em",
    T5: "Mùa Hoa Của Mình",
    T6: "Tulip đỏ là lời anh muốn nói: yêu em trọn vẹn.",
  },
  labels: cardLabels(true),
  sample: () => sampleFor('valentine'),
};
export default function ValentineTulipRed({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="arch" art={{ hero: <Tulip />, divider: <HeartLine />, closing: <Tulip />, fall: <Petal />, placeholder: <Tulip /> }} />;
}