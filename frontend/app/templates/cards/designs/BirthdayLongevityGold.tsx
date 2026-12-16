'use client';
import { AuspiciousCloud, Corner, Peach } from '../art/common';
import { birthdayLabels, elderBirthday } from '../copy';
import { type DesignProps, CardPage } from '../Card';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/BirthdayLongevityGold.css',
  bodyClass: 'BirthdayLongevityGold',
  product: 'birthday',
  texts: {
    Greeting: "Thọ Tỷ Nam Sơn",
    T1: "Con Cháu Kính Mời Quý Khách Đến Dự Lễ Mừng Thọ",
    T2: "Thư Mời Mừng Thọ",
    T3: "Con cháu trong gia đình kính mời quý khách đến chung vui, cùng chúc ông bà sống lâu trăm tuổi, phúc thọ an khang.",
    T4: "Lễ Mừng Thọ",
    T5: "Ảnh Gia Đình",
    T6: "Gia đình xin chân thành cảm ơn quý khách.",
    DressNote: "Ví Dụ: Áo Dài Tông Vàng, Đỏ",
  },
  labels: birthdayLabels,
  sample: elderBirthday,
};
export default function BirthdayLongevityGold({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="frame" art={{ hero: <Peach />, divider: <AuspiciousCloud />, closing: <Peach />, corner: <Corner />, placeholder: <Peach /> }} />;
}