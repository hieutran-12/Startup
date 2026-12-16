'use client';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import { Handbag } from '../art/womensDay';
import type { CardMeta } from '../kit';
import { Dash } from '../art/common';
export const meta: CardMeta = {
  css: '/templates/styles/WomensDayHandbagChic.css',
  bodyClass: 'WomensDayHandbagChic',
  product: 'womensDay',
  texts: {
    Greeting: "Chic & Chill",
    T1: "Gửi Cô Nàng Sành Điệu Nhất",
    T2: "Lời Nhắn Thời Thượng",
    T4: "Hẹn Đi Shopping",
    T5: "Lookbook",
    T6: "Chúc bạn luôn tự tin, sành điệu & là chính mình.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('womensDay'),
};
export default function WomensDayHandbagChic({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="offset" art={{ hero: <Handbag />, divider: <Dash />, closing: <Handbag />, placeholder: <Handbag /> }} />;
}