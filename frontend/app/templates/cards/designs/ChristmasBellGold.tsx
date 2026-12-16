'use client';
import { Corner, Flourish, Star } from '../art/common';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import { Bells } from '../art/christmas';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/ChristmasBellGold.css',
  bodyClass: 'ChristmasBellGold',
  product: 'christmas',
  texts: {
    Greeting: "Jingle Bells",
    T1: "Tiếng Chuông Đêm Giáng Sinh",
    T2: "Lời Thương Gửi Em",
    T3: "Từ Ngày Mình Chung Đôi",
    T4: "Hẹn Em Đêm Noel",
    T5: "Khoảnh Khắc Lấp Lánh",
    T6: "Mỗi tiếng chuông ngân là một lời anh thương em.",
  },
  labels: cardLabels(true),
  sample: () => sampleFor('christmas'),
};
export default function ChristmasBellGold({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="arch" art={{ hero: <Bells />, divider: <Flourish />, closing: <Bells />, fall: <Star />, corner: <Corner />, placeholder: <Bells /> }} />;
}