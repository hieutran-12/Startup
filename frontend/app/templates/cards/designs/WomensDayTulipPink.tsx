'use client';
import { Flourish, Petal, Tulip } from '../art/common';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/WomensDayTulipPink.css',
  bodyClass: 'WomensDayTulipPink',
  product: 'womensDay',
  texts: {
    Greeting: "Happy Women's Day",
    T1: "Mừng Ngày 8 Tháng 3",
    T2: "Đôi Lời Gửi Trao",
    T4: "Một Lời Hẹn",
    T5: "Khoảnh Khắc Đẹp",
    T6: "Chúc bạn luôn rạng rỡ như những đóa tulip mùa xuân.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('womensDay'),
};
export default function WomensDayTulipPink({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="arch" art={{ hero: <Tulip />, divider: <Flourish />, closing: <Tulip />, fall: <Petal />, placeholder: <Tulip /> }} />;
}