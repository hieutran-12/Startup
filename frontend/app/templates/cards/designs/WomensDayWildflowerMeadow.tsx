'use client';
import { Leaves, Petal, Wildflowers } from '../art/common';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/WomensDayWildflowerMeadow.css',
  bodyClass: 'WomensDayWildflowerMeadow',
  product: 'womensDay',
  texts: {
    Greeting: "Wild & Free",
    T1: "Gửi Người Phụ Nữ Tự Do",
    T2: "Lời Chúc Từ Đồng Cỏ",
    T4: "Hẹn Gặp",
    T5: "Những Ngày Nắng Gió",
    T6: "Chúc bạn luôn tự do & tươi tắn như hoa dại.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('womensDay'),
};
export default function WomensDayWildflowerMeadow({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="arch" art={{ hero: <Wildflowers />, divider: <Leaves />, closing: <Wildflowers />, fall: <Petal />, placeholder: <Wildflowers /> }} />;
}