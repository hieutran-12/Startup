'use client';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import { Venus } from '../art/womensDay';
import type { CardMeta } from '../kit';
import { Dash } from '../art/common';
export const meta: CardMeta = {
  css: '/templates/styles/WomensDayVenusCoral.css',
  bodyClass: 'WomensDayVenusCoral',
  product: 'womensDay',
  texts: {
    Greeting: "Girl Power",
    T1: "Phụ Nữ Là Sức Mạnh",
    T2: "Vì Bạn Xứng Đáng",
    T4: "Cùng Nhau Gặp Mặt",
    T5: "Những Người Phụ Nữ Phi Thường",
    T6: "Mạnh mẽ, tự tin & luôn là chính mình.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('womensDay'),
};
export default function WomensDayVenusCoral({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="stack" art={{ hero: <Venus />, divider: <Dash />, closing: <Venus />, placeholder: <Venus /> }} />;
}