'use client';
import { Snowflake, SnowGlobe } from '../art/christmas';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import { Flourish } from '../art/common';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/ChristmasSnowGlobeBlue.css',
  bodyClass: 'ChristmasSnowGlobeBlue',
  product: 'christmas',
  texts: {
    Greeting: "Snow Globe Wishes",
    T1: "Ước Gì Giữ Mãi Mùa Đông Này",
    T2: "Lời Ước",
    T3: "Những Mùa Đông Đã Qua",
    T4: "Hẹn Em Ngắm Tuyết",
    T5: "Khoảnh Khắc Lấp Lánh",
    T6: "Anh muốn giữ mãi khoảnh khắc này cùng em.",
  },
  labels: cardLabels(true),
  sample: () => sampleFor('christmas'),
};
export default function ChristmasSnowGlobeBlue({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="stack" art={{ hero: <SnowGlobe />, divider: <Flourish />, closing: <SnowGlobe />, fall: <Snowflake />, placeholder: <SnowGlobe /> }} />;
}