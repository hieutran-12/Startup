'use client';
import { Dot, Flourish, Perfume, Rose } from '../art/common';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/WomensDayPerfumeRose.css',
  bodyClass: 'WomensDayPerfumeRose',
  product: 'womensDay',
  texts: {
    Greeting: "Pour Femme",
    T1: "Gửi Người Phụ Nữ Quyến Rũ Nhất",
    T2: "Lời Nhắn Thơm Ngát",
    T4: "Lời Mời",
    T5: "Những Khoảnh Khắc Thơm Hương",
    T6: "Mong bạn luôn tỏa hương theo cách của riêng mình.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('womensDay'),
};
export default function WomensDayPerfumeRose({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="offset" art={{ hero: <Perfume />, divider: <Flourish />, closing: <Rose />, fall: <Dot />, placeholder: <Perfume /> }} />;
}