'use client';
import { birthdayLabels, kidBirthday } from '../copy';
import { type DesignProps, CardPage } from '../Card';
import { Bit, Confetti } from '../art/common';
import { Lollipop } from '../art/birthday';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/BirthdayLollipopCandy.css',
  bodyClass: 'BirthdayLollipopCandy',
  product: 'birthday',
  texts: {
    Greeting: "Candy Land",
    T1: "Mời Bạn Đến Xứ Sở Kẹo Ngọt Của Bé",
    T2: "Thân Mời",
    T3: "Kẹo ngọt, bánh xinh & thật nhiều trò vui đang chờ. Đến dự sinh nhật bé nhé!",
    T4: "Tiệc Kẹo Ngọt",
    T5: "Những Viên Kẹo Kỷ Niệm",
    T6: "Cảm ơn bạn đã làm ngày của bé ngọt hơn cả kẹo!",
    DressNote: "Ví Dụ: Tông Kẹo Ngọt Nhiều Màu",
  },
  labels: birthdayLabels,
  sample: kidBirthday,
};
export default function BirthdayLollipopCandy({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="scallop" art={{ hero: <Lollipop />, divider: <Confetti />, closing: <Lollipop />, fall: <Bit />, placeholder: <Lollipop /> }} />;
}