'use client';
import { type DesignProps, CardPage } from '../Card';
import { Bells, Snowflake } from '../art/christmas';
import { cardLabels, sampleFor } from '../copy';
import { Flourish } from '../art/common';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/ChristmasBellsSilver.css',
  bodyClass: 'ChristmasBellsSilver',
  product: 'christmas',
  texts: {
    Greeting: "Silver Bells",
    T1: "Tiếng Chuông Bạc Gọi Tên Em",
    T2: "Lời Thương",
    T3: "Từ Ngày Mình Chung Đôi",
    T4: "Hẹn Em Đêm Noel",
    T5: "Khoảnh Khắc Trong Trẻo",
    T6: "Mỗi tiếng chuông ngân là một lời anh nhớ em.",
  },
  labels: cardLabels(true),
  sample: () => sampleFor('christmas'),
};
export default function ChristmasBellsSilver({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="frame" art={{ hero: <Bells />, divider: <Flourish />, closing: <Bells />, fall: <Snowflake />, placeholder: <Bells /> }} />;
}