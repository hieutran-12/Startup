'use client';
import { type DesignProps, CardPage } from '../Card';
import { Flourish, Orchid } from '../art/common';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/VNWomensDayOrchidCream.css',
  bodyClass: 'VNWomensDayOrchidCream',
  product: 'vietnameseWomensDay',
  texts: {
    Greeting: "20.10",
    T1: "Một Đóa Lan Cho Em",
    T2: "Lời Nhắn Nhủ",
    T4: "Hẹn Em",
    T5: "Những Ngày Đẹp",
    T6: "Thanh lịch như lan, ấm áp như nắng thu.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('vietnameseWomensDay'),
};
export default function VNWomensDayOrchidCream({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="split" art={{ hero: <Orchid />, divider: <Flourish />, closing: <Orchid />, placeholder: <Orchid /> }} />;
}