'use client';
import { birthdayLabels, kidBirthday } from '../copy';
import { type DesignProps, CardPage } from '../Card';
import { Confetti, Dot } from '../art/common';
import { Seashell } from '../art/birthday';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/BirthdayMermaidTeal.css',
  bodyClass: 'BirthdayMermaidTeal',
  product: 'birthday',
  texts: {
    Greeting: "Under The Sea",
    T1: "Mời Bạn Lặn Xuống Đại Dương Dự Tiệc Của Bé",
    T2: "Lời Mời Từ Biển Xanh",
    T3: "Nàng tiên cá nhỏ sắp thêm một tuổi! Mời bạn cùng bơi đến bữa tiệc đầy vỏ sò, ngọc trai & tiếng cười.",
    T4: "Bữa Tiệc Dưới Biển",
    T5: "Kho Báu Của Bé",
    T6: "Cảm ơn bạn đã bơi đến chung vui cùng bé!",
    DressNote: "Ví Dụ: Tông Xanh Ngọc, Hồng Pastel",
  },
  labels: birthdayLabels,
  sample: kidBirthday,
};
export default function BirthdayMermaidTeal({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="scallop" art={{ hero: <Seashell />, divider: <Confetti />, closing: <Seashell />, fall: <Dot />, placeholder: <Seashell /> }} />;
}