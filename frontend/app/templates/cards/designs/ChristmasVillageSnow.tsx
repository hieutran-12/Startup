'use client';
import { PineBranch, Snowflake, Village } from '../art/christmas';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/ChristmasVillageSnow.css',
  bodyClass: 'ChristmasVillageSnow',
  product: 'christmas',
  texts: {
    Greeting: "Silent Night",
    T1: "Đêm Đông Ở Ngôi Làng Nhỏ",
    T2: "Lời Thì Thầm Mùa Đông",
    T3: "Những Mùa Tuyết Bên Nhau",
    T4: "Hẹn Em Đêm Thánh",
    T5: "Những Đêm Đông",
    T6: "Mong mỗi mùa đông đều được trở về nhà cùng em.",
  },
  labels: cardLabels(true),
  sample: () => sampleFor('christmas'),
};
export default function ChristmasVillageSnow({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="scallop" art={{ hero: <Village />, divider: <PineBranch />, closing: <Snowflake />, fall: <Snowflake />, placeholder: <Snowflake /> }} />;
}