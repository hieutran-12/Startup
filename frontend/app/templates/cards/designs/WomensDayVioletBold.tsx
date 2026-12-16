'use client';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import { Venus } from '../art/womensDay';
import { Leaves } from '../art/common';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/WomensDayVioletBold.css',
  bodyClass: 'WomensDayVioletBold',
  product: 'womensDay',
  texts: {
    Greeting: "International Women's Day",
    T1: "Chúc Mừng Ngày Quốc Tế Phụ Nữ",
    T2: "Vì Bạn Xứng Đáng",
    T4: "Cùng Nhau Gặp Mặt",
    T5: "Những Người Phụ Nữ Phi Thường",
    T6: "Mạnh mẽ, tự tin & luôn là chính mình.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('womensDay'),
};
export default function WomensDayVioletBold({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="badge" art={{ hero: <Venus />, divider: <Leaves />, closing: <Venus />, placeholder: <Venus /> }} />;
}