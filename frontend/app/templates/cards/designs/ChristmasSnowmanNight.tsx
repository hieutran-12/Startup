'use client';
import { PineBranch, Snowflake, Snowman } from '../art/christmas';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/ChristmasSnowmanNight.css',
  bodyClass: 'ChristmasSnowmanNight',
  product: 'christmas',
  texts: {
    Greeting: "Let It Snow",
    T1: "Đêm Tuyết Rơi Bên Em",
    T2: "Lời Nhắn Mùa Đông",
    T3: "Những Mùa Tuyết Bên Nhau",
    T4: "Hẹn Em Ra Phố",
    T5: "Những Đêm Đông",
    T6: "Ngoài trời có tuyết, trong tim có em.",
  },
  labels: cardLabels(true),
  sample: () => sampleFor('christmas'),
};
export default function ChristmasSnowmanNight({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="ring" art={{ hero: <Snowman />, divider: <PineBranch />, closing: <Snowman />, fall: <Snowflake />, placeholder: <Snowflake /> }} />;
}