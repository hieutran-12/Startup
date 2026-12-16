'use client';
import { Constellation, Moon, Star } from '../art/common';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/ValentineMoonNight.css',
  bodyClass: 'ValentineMoonNight',
  product: 'valentine',
  texts: {
    Greeting: "Fly Me To The Moon",
    T1: "Yêu Em Đến Tận Cung Trăng",
    T2: "Lời Thì Thầm Dưới Trăng",
    T3: "Đã Cùng Ngắm Trăng",
    T4: "Hẹn Em Đêm Nay",
    T5: "Những Đêm Có Nhau",
    T6: "Anh yêu em, đến trăng & quay về.",
  },
  labels: cardLabels(true),
  sample: () => sampleFor('valentine'),
};
export default function ValentineMoonNight({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="oval" art={{ hero: <Moon />, divider: <Constellation />, closing: <Moon />, fall: <Star />, placeholder: <Star /> }} />;
}