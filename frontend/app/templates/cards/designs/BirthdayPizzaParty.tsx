'use client';
import { birthdayLabels, teenBirthday } from '../copy';
import { type DesignProps, CardPage } from '../Card';
import { Confetti } from '../art/common';
import { Pizza } from '../art/birthday';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/BirthdayPizzaParty.css',
  bodyClass: 'BirthdayPizzaParty',
  product: 'birthday',
  texts: {
    Greeting: "Pizza Party!",
    T1: "Mời Bạn Đến Quẩy Tiệc Pizza Sinh Nhật",
    T2: "Thực Đơn Hôm Nay",
    T3: "Pizza nóng hổi, nước ngọt mát lạnh & hội bạn thân. Ghé qua chung vui sinh nhật mình nhé!",
    T4: "Giờ Ra Lò",
    T5: "Những Miếng Kỷ Niệm",
    T6: "Cảm ơn bạn đã đến, phần pizza ngon nhất dành cho bạn!",
    DressNote: "Ví Dụ: Thoải Mái, Năng Động",
  },
  labels: birthdayLabels,
  sample: teenBirthday,
};
export default function BirthdayPizzaParty({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="tape" art={{ hero: <Pizza />, divider: <Confetti />, closing: <Pizza />, placeholder: <Pizza /> }} />;
}