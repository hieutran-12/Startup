'use client';
import { PineBranch, Snowflake, Village } from '../art/christmas';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/ChristmasVillageWarm.css',
  bodyClass: 'ChristmasVillageWarm',
  product: 'christmas',
  texts: {
    Greeting: "Home For Christmas",
    T1: "Về Nhà Đón Giáng Sinh Cùng Em",
    T2: "Lời Nhắn",
    T3: "Những Mùa Đông Về Nhà",
    T4: "Hẹn Em Đêm Noel",
    T5: "Thước Phim Kỷ Niệm",
    T6: "Nhà là nơi có em.",
  },
  labels: cardLabels(true),
  sample: () => sampleFor('christmas'),
};
export default function ChristmasVillageWarm({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="film" art={{ hero: <Village />, divider: <PineBranch />, closing: <Village />, fall: <Snowflake />, placeholder: <Snowflake /> }} />;
}