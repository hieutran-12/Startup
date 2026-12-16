'use client';
import { PolarBear, Snowflake } from '../art/christmas';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
import { Dash } from '../art/common';
export const meta: CardMeta = {
  css: '/templates/styles/ChristmasPolarBearIce.css',
  bodyClass: 'ChristmasPolarBearIce',
  product: 'christmas',
  texts: {
    Greeting: "Bear Hugs",
    T1: "Ôm Em Thật Chặt Mùa Đông Này",
    T2: "Lời Nhắn Từ Bắc Cực",
    T3: "Những Cái Ôm Mùa Đông",
    T4: "Hẹn Em Đêm Noel",
    T5: "Những Ngày Lạnh Mà Ấm",
    T6: "Trời lạnh mấy cũng có anh ôm em.",
  },
  labels: cardLabels(true),
  sample: () => sampleFor('christmas'),
};
export default function ChristmasPolarBearIce({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="blob" art={{ hero: <PolarBear />, divider: <Dash />, closing: <PolarBear />, fall: <Snowflake />, placeholder: <PolarBear /> }} />;
}