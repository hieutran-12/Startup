'use client';
import { HeartLine, Petal, Rose } from '../art/common';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/ValentineRoseRed.css',
  bodyClass: 'ValentineRoseRed',
  product: 'valentine',
  texts: {
    Greeting: "Happy Valentine's Day",
    T1: "Gửi Người Anh Thương",
    T2: "Thư Tình",
    T3: "Ngày Bên Nhau",
    T4: "Hẹn Em Tối 14/2",
    T5: "Chuyện Của Chúng Mình",
    T6: "Mãi là của nhau nhé.",
  },
  labels: cardLabels(true),
  sample: () => sampleFor('valentine'),
};
export default function ValentineRoseRed({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="arch" art={{ hero: <Rose />, divider: <HeartLine />, closing: <Rose />, fall: <Petal />, placeholder: <Rose /> }} />;
}