'use client';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import { Snowflake } from '../art/christmas';
import { Flourish } from '../art/common';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/ChristmasSilverFrost.css',
  bodyClass: 'ChristmasSilverFrost',
  product: 'christmas',
  texts: {
    Greeting: "Winter Wonderland",
    T1: "Mùa Đông Lấp Lánh",
    T2: "Lời Thương Mùa Đông",
    T3: "Những Ngày Bên Nhau",
    T4: "Lời Hẹn Đêm Noel",
    T5: "Khoảnh Khắc Mùa Đông",
    T6: "Mùa đông này, để anh giữ ấm cho em.",
  },
  labels: cardLabels(true),
  sample: () => sampleFor('christmas'),
};
export default function ChristmasSilverFrost({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="oval" art={{ hero: <Snowflake />, divider: <Flourish />, closing: <Snowflake />, fall: <Snowflake />, placeholder: <Snowflake /> }} />;
}