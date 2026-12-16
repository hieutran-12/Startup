'use client';
import { Corner, Fan, Flourish, Petal } from '../art/common';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/VNWomensDayFanRed.css',
  bodyClass: 'VNWomensDayFanRed',
  product: 'vietnameseWomensDay',
  texts: {
    Greeting: "Mừng Ngày Phụ Nữ Việt Nam",
    T1: "Gửi Em, Người Con Gái Của Anh",
    T2: "Thư Tay",
    T4: "Hẹn Em Tối Nay",
    T5: "Kỷ Niệm Của Mình",
    T6: "Chúc em mãi duyên dáng & hạnh phúc.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('vietnameseWomensDay'),
};
export default function VNWomensDayFanRed({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="frame" art={{ hero: <Fan />, divider: <Flourish />, closing: <Fan />, fall: <Petal />, corner: <Corner />, placeholder: <Fan /> }} />;
}