'use client';
import { AuspiciousCloud, Corner, Peach } from '../art/common';
import { birthdayLabels, elderBirthday } from '../copy';
import { type DesignProps, CardPage } from '../Card';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/BirthdayLongevityRed.css',
  bodyClass: 'BirthdayLongevityRed',
  product: 'birthday',
  texts: {
    Greeting: "Phúc Như Đông Hải",
    T1: "Con Cháu Kính Mời Quý Khách Đến Dự Lễ Mừng Thọ",
    T2: "Thư Mời Mừng Thọ",
    T3: "Nhân dịp thượng thọ, con cháu trong gia đình kính mời quý khách đến chung vui, cùng chúc phúc như Đông Hải, thọ tỷ Nam Sơn.",
    T4: "Lễ Mừng Thọ",
    T5: "Ảnh Gia Đình",
    T6: "Sự hiện diện của quý khách là niềm vinh hạnh của gia đình.",
    DressNote: "Ví Dụ: Áo Dài Hoặc Trang Phục Tông Đỏ Vàng",
  },
  labels: birthdayLabels,
  sample: elderBirthday,
};
export default function BirthdayLongevityRed({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="frame" art={{ hero: <Peach />, divider: <AuspiciousCloud />, closing: <Peach />, corner: <Corner />, placeholder: <Peach /> }} />;
}