'use client';
import { Hibiscus, Leaves, Petal } from '../art/common';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/WomensDayHibiscusCoral.css',
  bodyClass: 'WomensDayHibiscusCoral',
  product: 'womensDay',
  texts: {
    Greeting: "Bloom Bright",
    T1: "Gửi Người Phụ Nữ Rực Rỡ Nhất",
    T2: "Lời Chúc",
    T4: "Hẹn Gặp Nhé",
    T5: "Những Ngày Nắng",
    T6: "Chúc bạn luôn rực rỡ & tràn đầy năng lượng.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('womensDay'),
};
export default function WomensDayHibiscusCoral({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="blob" art={{ hero: <Hibiscus />, divider: <Leaves />, closing: <Hibiscus />, fall: <Petal />, placeholder: <Hibiscus /> }} />;
}