'use client';
import { Constellation, Moon, Star } from '../art/common';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/ChristmasMoonNight.css',
  bodyClass: 'ChristmasMoonNight',
  product: 'christmas',
  texts: {
    Greeting: "Silent Night",
    T1: "Dưới Ánh Trăng Đêm Giáng Sinh",
    T2: "Lời Thì Thầm",
    T3: "Ta Đã Cùng Nhau",
    T4: "Hẹn Em Dưới Trăng",
    T5: "Những Đêm Có Nhau",
    T6: "Trăng đêm nay đẹp lắm, nhưng không đẹp bằng em.",
  },
  labels: cardLabels(true),
  sample: () => sampleFor('christmas'),
};
export default function ChristmasMoonNight({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="badge" art={{ hero: <Moon />, divider: <Constellation />, closing: <Moon />, fall: <Star />, placeholder: <Star /> }} />;
}