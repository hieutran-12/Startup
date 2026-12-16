'use client';
import { Leaves, Lotus, Petal } from '../art/common';
import { type DesignProps, CardPage } from '../Card';
import { NonLa } from '../art/vietnameseWomensDay';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/VNWomensDayNonLaLotus.css',
  bodyClass: 'VNWomensDayNonLaLotus',
  product: 'vietnameseWomensDay',
  texts: {
    Greeting: "Con Gái Việt",
    T1: "Gửi Em, Dịu Dàng Như Nón Lá Hoa Sen",
    T2: "Lời Thương",
    T4: "Hẹn Em",
    T5: "Những Ngày Bình Yên",
    T6: "Em là nét đẹp Việt mà anh thương nhất.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('vietnameseWomensDay'),
};
export default function VNWomensDayNonLaLotus({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="oval" art={{ hero: <NonLa />, divider: <Leaves />, closing: <Lotus />, fall: <Petal />, placeholder: <NonLa /> }} />;
}