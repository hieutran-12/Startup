'use client';
import { Leaves, Pansy, Petal } from '../art/common';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/WomensDayPansyViolet.css',
  bodyClass: 'WomensDayPansyViolet',
  product: 'womensDay',
  texts: {
    Greeting: "Smile!",
    T1: "Gửi Bạn Một Nụ Cười Thật Tươi",
    T2: "Lời Chúc Vui Vẻ",
    T4: "Hẹn Bạn Nhé",
    T5: "Những Ngày Vui",
    T6: "Chúc bạn luôn cười tươi như đóa păng-xê nhỏ.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('womensDay'),
};
export default function WomensDayPansyViolet({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="scallop" art={{ hero: <Pansy />, divider: <Leaves />, closing: <Pansy />, fall: <Petal />, placeholder: <Pansy /> }} />;
}