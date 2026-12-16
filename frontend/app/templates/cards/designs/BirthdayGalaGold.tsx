'use client';
import { Constellation, Corner, Flourish, Star } from '../art/common';
import { birthdayLabels, adultBirthday } from '../copy';
import { type DesignProps, CardPage } from '../Card';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/BirthdayGalaGold.css',
  bodyClass: 'BirthdayGalaGold',
  product: 'birthday',
  texts: {
    Greeting: "Celebrate",
    T1: "Trân Trọng Kính Mời Bạn Đến Dự Dạ Tiệc Sinh Nhật Của",
    T2: "Một Đêm Đáng Nhớ",
    T3: "Thêm một tuổi mới, thêm một lý do để nâng ly. Rất mong bạn đến cùng mình đón tuổi mới thật rực rỡ.",
    T4: "Dạ Tiệc",
    T5: "Những Khoảnh Khắc",
    T6: "Hẹn gặp bạn dưới ánh đèn vàng.",
    DressNote: "Ví Dụ: Đen & Vàng Ánh Kim",
  },
  labels: birthdayLabels,
  sample: adultBirthday,
};
export default function BirthdayGalaGold({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="frame" art={{ hero: <Constellation />, divider: <Flourish />, closing: <Star />, fall: <Star />, corner: <Corner />, placeholder: <Star /> }} />;
}