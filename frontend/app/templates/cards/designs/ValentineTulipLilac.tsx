'use client';
import { Flourish, Petal, Tulip } from '../art/common';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/ValentineTulipLilac.css',
  bodyClass: 'ValentineTulipLilac',
  product: 'valentine',
  texts: {
    Greeting: "Love Blooms",
    T1: "Tình Yêu Nở Hoa",
    T2: "Lời Thương",
    T3: "Mình Đã Bên Nhau",
    T4: "Hẹn Em",
    T5: "Mùa Hoa Của Mình",
    T6: "Tình yêu của mình, mỗi ngày lại nở thêm một đóa.",
  },
  labels: cardLabels(true),
  sample: () => sampleFor('valentine'),
};
export default function ValentineTulipLilac({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="arch" art={{ hero: <Tulip />, divider: <Flourish />, closing: <Tulip />, fall: <Petal />, placeholder: <Tulip /> }} />;
}