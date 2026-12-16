'use client';
import { Candles, Corner, Dot, Star } from '../art/common';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import { Holly } from '../art/christmas';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/ChristmasCandleGold.css',
  bodyClass: 'ChristmasCandleGold',
  product: 'christmas',
  texts: {
    Greeting: "Holy Night",
    T1: "Thắp Nến Đêm Giáng Sinh",
    T2: "Lời Nguyện Ước",
    T3: "Bao Mùa Lễ Bên Nhau",
    T4: "Hẹn Em Đêm Thánh",
    T5: "Ánh Nến Kỷ Niệm",
    T6: "Mỗi ngọn nến là một điều ước, & điều ước nào cũng có em.",
  },
  labels: cardLabels(true),
  sample: () => sampleFor('christmas'),
};
export default function ChristmasCandleGold({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="frame" art={{ hero: <Candles />, divider: <Holly />, closing: <Candles />, fall: <Dot />, corner: <Corner />, placeholder: <Star /> }} />;
}