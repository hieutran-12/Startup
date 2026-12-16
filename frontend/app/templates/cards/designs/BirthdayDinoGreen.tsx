'use client';
import { birthdayLabels, kidBirthday } from '../copy';
import { type DesignProps, CardPage } from '../Card';
import { Bunting, Dot } from '../art/common';
import { Dino } from '../art/birthday';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/BirthdayDinoGreen.css',
  bodyClass: 'BirthdayDinoGreen',
  product: 'birthday',
  texts: {
    Greeting: "Roar!",
    T1: "Mời Bạn Đến Dự Tiệc Khủng Long Của Bé",
    T2: "Lệnh Triệu Tập Khủng Long",
    T3: "Các bạn khủng long nhỏ ơi, hãy cùng đến khu rừng của bé để ăn bánh, chơi trò chơi & gầm thật to nhé!",
    T4: "Cuộc Phiêu Lưu",
    T5: "Kỷ Nguyên Của Bé",
    T6: "Cảm ơn bạn đã đến chung vui cùng chú khủng long nhỏ!",
    DressNote: "Ví Dụ: Trang Phục Khủng Long Hoặc Tông Xanh Lá",
  },
  labels: birthdayLabels,
  sample: kidBirthday,
};
export default function BirthdayDinoGreen({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="scallop" art={{ hero: <Dino />, divider: <Bunting />, closing: <Dino />, fall: <Dot />, placeholder: <Dino /> }} />;
}