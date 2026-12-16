'use client';
import { type DesignProps, CardPage } from '../Card';
import { CallaLily, Leaves } from '../art/common';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/WomensDayCallaLilyWhite.css',
  bodyClass: 'WomensDayCallaLilyWhite',
  product: 'womensDay',
  texts: {
    Greeting: "Grace",
    T1: "Gửi Người Phụ Nữ Thanh Tao",
    T2: "Lời Tri Ân",
    T4: "Lời Mời",
    T5: "Khoảnh Khắc",
    T6: "Chúc bạn luôn thanh tao & kiêu hãnh như hoa rum trắng.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('womensDay'),
};
export default function WomensDayCallaLilyWhite({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="hexagon" art={{ hero: <CallaLily />, divider: <Leaves />, closing: <CallaLily />, placeholder: <CallaLily /> }} />;
}