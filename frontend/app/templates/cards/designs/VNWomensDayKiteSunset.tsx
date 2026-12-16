'use client';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import { Dash, Kite } from '../art/common';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/VNWomensDayKiteSunset.css',
  bodyClass: 'VNWomensDayKiteSunset',
  product: 'vietnameseWomensDay',
  texts: {
    Greeting: "Chiều Lộng Gió",
    T1: "Gửi Em Những Chiều Lộng Gió",
    T2: "Lời Nhắn",
    T4: "Hẹn Em Thả Diều",
    T5: "Thước Phim Kỷ Niệm",
    T6: "Anh muốn cùng em ngắm thật nhiều hoàng hôn.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('vietnameseWomensDay'),
};
export default function VNWomensDayKiteSunset({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="film" art={{ hero: <Kite />, divider: <Dash />, closing: <Kite />, placeholder: <Kite /> }} />;
}