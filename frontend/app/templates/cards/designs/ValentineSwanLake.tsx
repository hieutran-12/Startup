'use client';
import { type DesignProps, CardPage } from '../Card';
import { Flourish, Petal } from '../art/common';
import { cardLabels, sampleFor } from '../copy';
import { Swans } from '../art/valentine';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/ValentineSwanLake.css',
  bodyClass: 'ValentineSwanLake',
  product: 'valentine',
  texts: {
    Greeting: "Forever Together",
    T1: "Như Đôi Thiên Nga, Mình Mãi Bên Nhau",
    T2: "Lời Hứa",
    T3: "Đã Bên Nhau",
    T4: "Hẹn Em",
    T5: "Những Ngày Bình Yên",
    T6: "Thiên nga chỉ yêu một lần, & anh cũng vậy.",
  },
  labels: cardLabels(true),
  sample: () => sampleFor('valentine'),
};
export default function ValentineSwanLake({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="oval" art={{ hero: <Swans />, divider: <Flourish />, closing: <Swans />, fall: <Petal />, placeholder: <Swans /> }} />;
}