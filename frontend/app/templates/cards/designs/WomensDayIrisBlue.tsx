'use client';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import { Leaves, Petal } from '../art/common';
import { Iris } from '../art/womensDay';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/WomensDayIrisBlue.css',
  bodyClass: 'WomensDayIrisBlue',
  product: 'womensDay',
  texts: {
    Greeting: "For Her",
    T1: "Gửi Người Phụ Nữ Mạnh Mẽ",
    T2: "Lời Chúc",
    T4: "Hẹn Gặp",
    T5: "Những Khoảnh Khắc Đẹp",
    T6: "Như hoa diên vĩ, bạn mạnh mẽ mà vẫn thật dịu dàng.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('womensDay'),
};
export default function WomensDayIrisBlue({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="diamond" art={{ hero: <Iris />, divider: <Leaves />, closing: <Iris />, fall: <Petal />, placeholder: <Iris /> }} />;
}