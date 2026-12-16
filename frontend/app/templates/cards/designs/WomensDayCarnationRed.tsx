'use client';
import { Corner, Flourish, Petal } from '../art/common';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import { Carnation } from '../art/womensDay';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/WomensDayCarnationRed.css',
  bodyClass: 'WomensDayCarnationRed',
  product: 'womensDay',
  texts: {
    Greeting: "Happy Women's Day",
    T1: "Cảm Ơn Người Phụ Nữ Của Đời Con",
    T2: "Lời Con Muốn Nói",
    T4: "Bữa Tối Dành Cho Mẹ",
    T5: "Những Năm Tháng Bên Mẹ",
    T6: "Cẩm chướng đỏ, cho tình yêu thương không bao giờ phai.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('womensDay'),
};
export default function WomensDayCarnationRed({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="badge" art={{ hero: <Carnation />, divider: <Flourish />, closing: <Carnation />, fall: <Petal />, corner: <Corner />, placeholder: <Carnation /> }} />;
}