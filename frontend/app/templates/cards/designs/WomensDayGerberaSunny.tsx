'use client';
import { Gerbera, Leaves, Petal } from '../art/common';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/WomensDayGerberaSunny.css',
  bodyClass: 'WomensDayGerberaSunny',
  product: 'womensDay',
  texts: {
    Greeting: "Good Vibes",
    T1: "Chúc Bạn Một Ngày 8/3 Thật Rạng Rỡ",
    T2: "Lời Chúc Tràn Năng Lượng",
    T4: "Hẹn Bạn Nhé",
    T5: "Những Ngày Vui",
    T6: "Cười thật tươi nhé, vì nụ cười của bạn là nắng.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('womensDay'),
};
export default function WomensDayGerberaSunny({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="ring" art={{ hero: <Gerbera />, divider: <Leaves />, closing: <Gerbera />, fall: <Petal />, placeholder: <Gerbera /> }} />;
}