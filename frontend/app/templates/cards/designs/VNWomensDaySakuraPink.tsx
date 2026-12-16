'use client';
import { Flourish, Petal, Sakura } from '../art/common';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/VNWomensDaySakuraPink.css',
  bodyClass: 'VNWomensDaySakuraPink',
  product: 'vietnameseWomensDay',
  texts: {
    Greeting: "Mùa Hoa Anh Đào",
    T1: "Gửi Em Mùa Hoa Đẹp Nhất",
    T2: "Lời Thì Thầm",
    T4: "Hẹn Em",
    T5: "Kỷ Niệm Mùa Hoa",
    T6: "Em là mùa hoa đẹp nhất đời anh.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('vietnameseWomensDay'),
};
export default function VNWomensDaySakuraPink({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="oval" art={{ hero: <Sakura />, divider: <Flourish />, closing: <Sakura />, fall: <Petal />, placeholder: <Sakura /> }} />;
}