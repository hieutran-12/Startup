'use client';
import { Flourish, Peony, Petal } from '../art/common';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/WomensDayPeonyCoral.css',
  bodyClass: 'WomensDayPeonyCoral',
  product: 'womensDay',
  texts: {
    Greeting: "Happy 8/3",
    T1: "Ngày Của Những Đóa Hoa",
    T2: "Gửi Trao Yêu Thương",
    T4: "Hẹn Bạn Nhé",
    T5: "Những Nụ Cười",
    T6: "Mãi xinh đẹp, mãi hạnh phúc nhé!",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('womensDay'),
};
export default function WomensDayPeonyCoral({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="polaroid" art={{ hero: <Peony />, divider: <Flourish />, closing: <Peony />, fall: <Petal />, placeholder: <Peony /> }} />;
}