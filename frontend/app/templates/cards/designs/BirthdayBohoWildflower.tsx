'use client';
import { Leaves, Petal, Wildflowers } from '../art/common';
import { birthdayLabels, womanBirthday } from '../copy';
import { type DesignProps, CardPage } from '../Card';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/BirthdayBohoWildflower.css',
  bodyClass: 'BirthdayBohoWildflower',
  product: 'birthday',
  texts: {
    Greeting: "Wild & Free",
    T1: "Mời Bạn Đến Dự Tiệc Sinh Nhật Của Mình",
    T2: "Lời Mời",
    T3: "Không cầu kỳ, chỉ có hoa, nắng, nhạc & những người bạn thân. Đến cùng mình nhé!",
    T4: "Buổi Tiệc",
    T5: "Những Ngày Nắng Gió",
    T6: "Cảm ơn bạn đã luôn ở bên mình.",
    DressNote: "Ví Dụ: Váy Boho, Tông Đất",
  },
  labels: birthdayLabels,
  sample: womanBirthday,
};
export default function BirthdayBohoWildflower({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="arch" art={{ hero: <Wildflowers />, divider: <Leaves />, closing: <Wildflowers />, fall: <Petal />, placeholder: <Wildflowers /> }} />;
}