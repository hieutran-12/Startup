'use client';
import { Bouquet, Lanterns, Leaves, Petal } from '../art/common';
import { adultBirthday, birthdayLabels } from '../copy';
import { type DesignProps, CardPage } from '../Card';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/BirthdayGardenParty.css',
  bodyClass: 'BirthdayGardenParty',
  product: 'birthday',
  texts: {
    Greeting: "Garden Party",
    T1: "Mời Bạn Đến Dự Tiệc Sinh Nhật Trong Vườn",
    T2: "Lời Mời Từ Khu Vườn",
    T3: "Dưới tán cây xanh & những dây đèn nhỏ, mình mong được cùng bạn đón thêm một tuổi mới thật bình yên.",
    T4: "Buổi Tiệc Trong Vườn",
    T5: "Góc Vườn Kỷ Niệm",
    T6: "Cảm ơn bạn đã đến & làm khu vườn thêm rộn ràng.",
    DressNote: "Ví Dụ: Váy Hoa, Sơ Mi Linen",
  },
  labels: birthdayLabels,
  sample: adultBirthday,
};
export default function BirthdayGardenParty({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="arch" art={{ hero: <Lanterns />, divider: <Leaves />, closing: <Bouquet />, fall: <Petal />, placeholder: <Bouquet /> }} />;
}