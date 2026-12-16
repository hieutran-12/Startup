'use client';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import { Heart, Leaves } from '../art/common';
import { Mistletoe } from '../art/christmas';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/ChristmasMistletoeKiss.css',
  bodyClass: 'ChristmasMistletoeKiss',
  product: 'christmas',
  texts: {
    Greeting: "Under The Mistletoe",
    T1: "Gặp Nhau Dưới Nhành Tầm Gửi",
    T2: "Lời Thì Thầm",
    T3: "Từ Nụ Hôn Đầu",
    T4: "Hẹn Em Đêm Noel",
    T5: "Những Khoảnh Khắc Của Mình",
    T6: "Năm nào cũng hẹn em dưới nhành tầm gửi nhé.",
  },
  labels: cardLabels(true),
  sample: () => sampleFor('christmas'),
};
export default function ChristmasMistletoeKiss({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="heart" art={{ hero: <Mistletoe />, divider: <Leaves />, closing: <Mistletoe />, fall: <Heart />, placeholder: <Mistletoe /> }} />;
}