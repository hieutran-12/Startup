'use client';
import { Leaves, Pansy, Petal } from '../art/common';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/VNWomensDayPansyBlue.css',
  bodyClass: 'VNWomensDayPansyBlue',
  product: 'vietnameseWomensDay',
  texts: {
    Greeting: "Cười Lên Nào",
    T1: "Gửi Em Một Nụ Cười Thật Tươi",
    T2: "Lời Nhắn Nhỏ Xinh",
    T4: "Hẹn Em Đi Chơi",
    T5: "Những Ngày Vui",
    T6: "Nụ cười của em là điều anh muốn giữ mãi.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('vietnameseWomensDay'),
};
export default function VNWomensDayPansyBlue({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="ring" art={{ hero: <Pansy />, divider: <Leaves />, closing: <Pansy />, fall: <Petal />, placeholder: <Pansy /> }} />;
}