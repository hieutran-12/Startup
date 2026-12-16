'use client';
import { Dot, Flourish, HoiAnLanterns } from '../art/common';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/VNWomensDayLanternPink.css',
  bodyClass: 'VNWomensDayLanternPink',
  product: 'vietnameseWomensDay',
  texts: {
    Greeting: "Phố Hội Lên Đèn",
    T1: "Hẹn Em Một Tối Phố Hội Lên Đèn",
    T2: "Lời Thương",
    T4: "Hẹn Em Dạo Phố",
    T5: "Những Tối Bên Nhau",
    T6: "Phố có ngàn ánh đèn, anh chỉ nhìn thấy em.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('vietnameseWomensDay'),
};
export default function VNWomensDayLanternPink({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="stack" art={{ hero: <HoiAnLanterns />, divider: <Flourish />, closing: <HoiAnLanterns />, fall: <Dot />, placeholder: <HoiAnLanterns /> }} />;
}