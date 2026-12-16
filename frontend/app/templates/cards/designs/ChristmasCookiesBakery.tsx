'use client';
import { Cookies, Holly, Snowflake } from '../art/christmas';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/ChristmasCookiesBakery.css',
  bodyClass: 'ChristmasCookiesBakery',
  product: 'christmas',
  texts: {
    Greeting: "Baked With Love",
    T1: "Nướng Bánh Noel Cùng Em",
    T2: "Công Thức Yêu Thương",
    T3: "Những Mùa Bánh Ngọt",
    T4: "Hẹn Em Vào Bếp",
    T5: "Góc Bếp Của Hai Đứa",
    T6: "Công thức ngọt nhất là có em bên cạnh.",
  },
  labels: cardLabels(true),
  sample: () => sampleFor('christmas'),
};
export default function ChristmasCookiesBakery({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="scallop" art={{ hero: <Cookies />, divider: <Holly />, closing: <Cookies />, fall: <Snowflake />, placeholder: <Cookies /> }} />;
}