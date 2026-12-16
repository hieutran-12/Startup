'use client';
import { Flourish, Petal, Tulip } from '../art/common';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/WomensDayTulipPinkStack.css',
  bodyClass: 'WomensDayTulipPinkStack',
  product: 'womensDay',
  texts: {
    Greeting: "With Love",
    T1: "Gửi Người Phụ Nữ Tôi Thương",
    T2: "Đôi Lời Muốn Nói",
    T4: "Hẹn Gặp Nhé",
    T5: "Những Ngày Bên Nhau",
    T6: "Một nhành tulip thay ngàn lời yêu thương.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('womensDay'),
};
export default function WomensDayTulipPinkStack({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="stack" art={{ hero: <Tulip />, divider: <Flourish />, closing: <Tulip />, fall: <Petal />, placeholder: <Tulip /> }} />;
}