'use client';
import { Holly, Snowflake, Wreath } from '../art/christmas';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/ChristmasWreathGreen.css',
  bodyClass: 'ChristmasWreathGreen',
  product: 'christmas',
  texts: {
    Greeting: "Merry Christmas",
    T1: "Chúc Mừng Giáng Sinh",
    T2: "Thư Gửi Người Thương",
    T3: "Mình Đã Bên Nhau",
    T4: "Lời Hẹn Đêm Thánh",
    T5: "Kỷ Niệm Của Mình",
    T6: "Mong mọi mùa Giáng Sinh sau này đều có em.",
  },
  labels: cardLabels(true),
  sample: () => sampleFor('christmas'),
};
export default function ChristmasWreathGreen({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="frame" art={{ hero: <Wreath />, divider: <Holly />, closing: <Wreath />, fall: <Snowflake />, placeholder: <Holly /> }} />;
}