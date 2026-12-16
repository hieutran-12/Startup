'use client';
import { adultBirthday, birthdayLabels } from '../copy';
import { type DesignProps, CardPage } from '../Card';
import { Candles, Dash } from '../art/common';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/BirthdayMinimalBeige.css',
  bodyClass: 'BirthdayMinimalBeige',
  product: 'birthday',
  texts: {
    Greeting: "Birthday",
    T1: "Thân Mời Bạn Đến Dự Sinh Nhật",
    T2: "Lời Mời",
    T3: "Không cần quà, chỉ cần bạn. Một buổi tối giản dị, đồ ăn ngon & những người bạn thân.",
    T4: "Thời Gian & Địa Điểm",
    T5: "Album",
    T6: "Cảm ơn vì đã ở đây.",
    DressNote: "Ví Dụ: Tông Trung Tính, Thoải Mái",
  },
  labels: birthdayLabels,
  sample: adultBirthday,
};
export default function BirthdayMinimalBeige({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="split" art={{ hero: <Candles />, divider: <Dash />, closing: <Candles />, placeholder: <Candles /> }} />;
}