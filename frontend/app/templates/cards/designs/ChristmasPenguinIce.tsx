'use client';
import { Penguin, Snowflake } from '../art/christmas';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
import { Dash } from '../art/common';
export const meta: CardMeta = {
  css: '/templates/styles/ChristmasPenguinIce.css',
  bodyClass: 'ChristmasPenguinIce',
  product: 'christmas',
  texts: {
    Greeting: "Cool Christmas",
    T1: "Mùa Đông Này Mình Ôm Nhau Nhé",
    T2: "Lời Nhắn Từ Nam Cực",
    T3: "Những Ngày Lạnh Bên Nhau",
    T4: "Hẹn Em Trượt Băng",
    T5: "Những Khoảnh Khắc Đáng Yêu",
    T6: "Lạnh mấy cũng không sao, vì mình có nhau.",
  },
  labels: cardLabels(true),
  sample: () => sampleFor('christmas'),
};
export default function ChristmasPenguinIce({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="tape" art={{ hero: <Penguin />, divider: <Dash />, closing: <Penguin />, fall: <Snowflake />, placeholder: <Penguin /> }} />;
}