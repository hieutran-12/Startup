'use client';
import { Snowflake, SnowGlobe } from '../art/christmas';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import { Flourish } from '../art/common';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/ChristmasSnowGlobePink.css',
  bodyClass: 'ChristmasSnowGlobePink',
  product: 'christmas',
  texts: {
    Greeting: "Winter Magic",
    T1: "Giữ Mùa Đông Này Trong Tay",
    T2: "Lời Nhắn Lấp Lánh",
    T3: "Những Mùa Đông Đã Qua",
    T4: "Hẹn Em Ngắm Tuyết",
    T5: "Khoảnh Khắc Lấp Lánh",
    T6: "Ước gì được giữ mãi khoảnh khắc này cùng em.",
  },
  labels: cardLabels(true),
  sample: () => sampleFor('christmas'),
};
export default function ChristmasSnowGlobePink({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="ring" art={{ hero: <SnowGlobe />, divider: <Flourish />, closing: <SnowGlobe />, fall: <Snowflake />, placeholder: <SnowGlobe /> }} />;
}