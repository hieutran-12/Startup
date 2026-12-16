'use client';
import { PineBranch, Snowflake } from '../art/christmas';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import { PineHills } from '../art/common';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/ChristmasPineForest.css',
  bodyClass: 'ChristmasPineForest',
  product: 'christmas',
  texts: {
    Greeting: "Winter Forest",
    T1: "Mùa Đông Trên Núi Cùng Em",
    T2: "Lời Nhắn Từ Rừng Thông",
    T3: "Những Mùa Đông Đã Qua",
    T4: "Hẹn Em Đi Trốn",
    T5: "Những Chuyến Đi",
    T6: "Cùng anh đi qua thật nhiều mùa đông nữa nhé.",
  },
  labels: cardLabels(true),
  sample: () => sampleFor('christmas'),
};
export default function ChristmasPineForest({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="arch" art={{ hero: <PineHills />, divider: <PineBranch />, closing: <PineHills />, fall: <Snowflake />, placeholder: <Snowflake /> }} />;
}