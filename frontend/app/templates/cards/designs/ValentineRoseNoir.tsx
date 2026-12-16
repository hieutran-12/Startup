'use client';
import { HeartLine, Petal, Rose } from '../art/common';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/ValentineRoseNoir.css',
  bodyClass: 'ValentineRoseNoir',
  product: 'valentine',
  texts: {
    Greeting: "Mon Amour",
    T1: "Tình Yêu Của Anh",
    T2: "Lời Từ Trái Tim",
    T3: "Đã Bên Nhau",
    T4: "Hẹn Em Bữa Tối",
    T5: "Những Kỷ Niệm",
    T6: "Anh yêu em, hôm nay & mãi mãi.",
  },
  labels: cardLabels(true),
  sample: () => sampleFor('valentine'),
};
export default function ValentineRoseNoir({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="hexagon" art={{ hero: <Rose />, divider: <HeartLine />, closing: <Rose />, fall: <Petal />, placeholder: <Rose /> }} />;
}