'use client';
import { Daffodil, Leaves, Petal } from '../art/common';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/WomensDayDaffodilYellow.css',
  bodyClass: 'WomensDayDaffodilYellow',
  product: 'womensDay',
  texts: {
    Greeting: "Happy Women's Day",
    T1: "Gửi Người Phụ Nữ Tươi Mới Như Mùa Xuân",
    T2: "Lời Chúc 8/3",
    T4: "Lời Mời Nhỏ",
    T5: "Những Khởi Đầu Đẹp",
    T6: "Chúc bạn luôn tươi mới & tràn đầy hy vọng.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('womensDay'),
};
export default function WomensDayDaffodilYellow({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="gate" art={{ hero: <Daffodil />, divider: <Leaves />, closing: <Daffodil />, fall: <Petal />, placeholder: <Daffodil /> }} />;
}