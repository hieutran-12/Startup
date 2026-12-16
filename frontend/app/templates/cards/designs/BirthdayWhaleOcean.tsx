'use client';
import { babyBirthday, birthdayLabels } from '../copy';
import { type DesignProps, CardPage } from '../Card';
import { Dash, Dot } from '../art/common';
import { Whale } from '../art/birthday';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/BirthdayWhaleOcean.css',
  bodyClass: 'BirthdayWhaleOcean',
  product: 'birthday',
  texts: {
    Greeting: "Splash!",
    T1: "Mời Bạn Đến Bữa Tiệc Đại Dương Của Bé",
    T2: "Lời Mời Từ Biển Xanh",
    T3: "Chú cá voi nhỏ sắp thêm một tuổi! Mời bạn bơi đến chung vui, cùng ăn bánh & chơi thật vui.",
    T4: "Tiệc Dưới Biển",
    T5: "Những Con Sóng Kỷ Niệm",
    T6: "Cảm ơn bạn đã bơi đến chung vui cùng bé!",
    DressNote: "Ví Dụ: Tông Xanh Biển, Trắng",
  },
  labels: birthdayLabels,
  sample: babyBirthday,
};
export default function BirthdayWhaleOcean({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="blob" art={{ hero: <Whale />, divider: <Dash />, closing: <Whale />, fall: <Dot />, placeholder: <Whale /> }} />;
}