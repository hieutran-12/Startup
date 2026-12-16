'use client';
import { type DesignProps, CardPage } from '../Card';
import { Mug, Snowflake } from '../art/christmas';
import { cardLabels, sampleFor } from '../copy';
import { HeartLine } from '../art/common';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/ChristmasCocoaDate.css',
  bodyClass: 'ChristmasCocoaDate',
  product: 'christmas',
  texts: {
    Greeting: "Hot Cocoa Date",
    T1: "Hẹn Em Một Cốc Cacao Nóng",
    T2: "Lời Rủ Rê",
    T3: "Bao Cốc Cacao Cùng Nhau",
    T4: "Hẹn Em Ở Quán Quen",
    T5: "Những Buổi Hẹn Mùa Đông",
    T6: "Cacao ngọt, nhưng không ngọt bằng em.",
  },
  labels: cardLabels(true),
  sample: () => sampleFor('christmas'),
};
export default function ChristmasCocoaDate({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="ticket" art={{ hero: <Mug />, divider: <HeartLine />, closing: <Mug />, fall: <Snowflake />, placeholder: <Mug /> }} />;
}