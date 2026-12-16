'use client';
import { Bouquet, Bow, Flourish, Petal } from '../art/common';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/WomensDayBouquetBlush.css',
  bodyClass: 'WomensDayBouquetBlush',
  product: 'womensDay',
  texts: {
    Greeting: "For You",
    T1: "Tặng Người Phụ Nữ Tuyệt Vời Nhất",
    T2: "Đôi Lời Muốn Nói",
    T4: "Hẹn Gặp Nhé",
    T5: "Kỷ Niệm Bên Nhau",
    T6: "Một bó hoa nhỏ thay ngàn lời yêu thương.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('womensDay'),
};
export default function WomensDayBouquetBlush({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="polaroid" art={{ hero: <Bouquet />, divider: <Flourish />, closing: <Bow />, fall: <Petal />, placeholder: <Bouquet /> }} />;
}