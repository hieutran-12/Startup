'use client';
import { Corner, Flourish, Petal } from '../art/common';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import { Lilac } from '../art/womensDay';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/WomensDayLilacPurple.css',
  bodyClass: 'WomensDayLilacPurple',
  product: 'womensDay',
  texts: {
    Greeting: "Ngày 8/3",
    T1: "Gửi Người Phụ Nữ Tuyệt Vời",
    T2: "Lời Cảm Ơn",
    T4: "Lời Hẹn",
    T5: "Kỷ Niệm",
    T6: "Cảm ơn vì đã luôn dịu dàng & mạnh mẽ.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('womensDay'),
};
export default function WomensDayLilacPurple({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="frame" art={{ hero: <Lilac />, divider: <Flourish />, closing: <Lilac />, fall: <Petal />, corner: <Corner />, placeholder: <Lilac /> }} />;
}