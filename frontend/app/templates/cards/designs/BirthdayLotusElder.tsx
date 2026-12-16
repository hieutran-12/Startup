'use client';
import { AuspiciousCloud, Lotus, Petal } from '../art/common';
import { birthdayLabels, elderBirthday } from '../copy';
import { type DesignProps, CardPage } from '../Card';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/BirthdayLotusElder.css',
  bodyClass: 'BirthdayLotusElder',
  product: 'birthday',
  texts: {
    Greeting: "Phúc Thọ An Khang",
    T1: "Con Cháu Kính Mời Quý Khách Đến Dự Lễ Mừng Thọ",
    T2: "Thư Mời",
    T3: "Nhân dịp thượng thọ của ông bà, con cháu kính mời quý khách đến dự buổi tiệc mừng thọ ấm cúng của gia đình.",
    T4: "Tiệc Mừng Thọ",
    T5: "Ảnh Gia Đình",
    T6: "Sự hiện diện của quý khách là niềm vinh hạnh của gia đình.",
    DressNote: "Ví Dụ: Áo Dài Hoặc Trang Phục Lịch Sự",
  },
  labels: birthdayLabels,
  sample: elderBirthday,
};
export default function BirthdayLotusElder({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="gate" art={{ hero: <Lotus />, divider: <AuspiciousCloud />, closing: <Lotus />, fall: <Petal />, placeholder: <Lotus /> }} />;
}