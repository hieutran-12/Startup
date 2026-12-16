'use client';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import { Leaves, Petal } from '../art/common';
import { Poppy } from '../art/womensDay';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/WomensDayPoppyRed.css',
  bodyClass: 'WomensDayPoppyRed',
  product: 'womensDay',
  texts: {
    Greeting: "Happy Women's Day",
    T1: "Gửi Người Phụ Nữ Rực Rỡ",
    T2: "Lời Chúc",
    T4: "Hẹn Gặp Nhé",
    T5: "Những Ngày Rực Rỡ",
    T6: "Chúc bạn luôn rực rỡ & tự tin như đóa anh túc đỏ.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('womensDay'),
};
export default function WomensDayPoppyRed({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="tape" art={{ hero: <Poppy />, divider: <Leaves />, closing: <Poppy />, fall: <Petal />, placeholder: <Poppy /> }} />;
}