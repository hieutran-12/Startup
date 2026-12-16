'use client';
import { Constellation, Moon, Star } from '../art/common';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/ChristmasMoonSilver.css',
  bodyClass: 'ChristmasMoonSilver',
  product: 'christmas',
  texts: {
    Greeting: "Moonlit Christmas",
    T1: "Đêm Noel Dưới Ánh Trăng Bạc",
    T2: "Lời Thì Thầm",
    T3: "Ta Đã Cùng Nhau",
    T4: "Hẹn Em Ngắm Trăng",
    T5: "Những Đêm Có Nhau",
    T6: "Ánh trăng đêm nay là của riêng hai đứa mình.",
  },
  labels: cardLabels(true),
  sample: () => sampleFor('christmas'),
};
export default function ChristmasMoonSilver({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="blob" art={{ hero: <Moon />, divider: <Constellation />, closing: <Moon />, fall: <Star />, placeholder: <Star /> }} />;
}