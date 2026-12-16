'use client';
import { Leaves, Petal, Sunflower } from '../art/common';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/WomensDaySunflowerYellow.css',
  bodyClass: 'WomensDaySunflowerYellow',
  product: 'womensDay',
  texts: {
    Greeting: "Happy Women's Day",
    T1: "Gửi Người Phụ Nữ Rạng Rỡ Như Nắng",
    T2: "Lời Chúc 8/3",
    T4: "Lời Mời Nhỏ",
    T5: "Những Ngày Nắng Đẹp",
    T6: "Chúc bạn luôn rạng rỡ như những đóa hướng dương.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('womensDay'),
};
export default function WomensDaySunflowerYellow({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="arch" art={{ hero: <Sunflower />, divider: <Leaves />, closing: <Sunflower />, fall: <Petal />, placeholder: <Sunflower /> }} />;
}