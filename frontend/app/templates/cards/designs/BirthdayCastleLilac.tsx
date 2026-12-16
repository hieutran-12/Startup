'use client';
import { birthdayLabels, kidBirthday } from '../copy';
import { type DesignProps, CardPage } from '../Card';
import { Castle, Sparkles } from '../art/birthday';
import type { CardMeta } from '../kit';
import { Star } from '../art/common';
export const meta: CardMeta = {
  css: '/templates/styles/BirthdayCastleLilac.css',
  bodyClass: 'BirthdayCastleLilac',
  product: 'birthday',
  texts: {
    Greeting: "Once Upon A Time",
    T1: "Mời Bạn Đến Lâu Đài Sinh Nhật Của Bé",
    T2: "Thư Mời Hoàng Gia",
    T3: "Ngày xửa ngày xưa, có một nàng công chúa nhỏ sắp thêm một tuổi. Mời bạn đến lâu đài cùng chung vui nhé!",
    T4: "Dạ Tiệc Lâu Đài",
    T5: "Chuyện Cổ Tích Của Bé",
    T6: "Và rồi mọi người sống hạnh phúc mãi mãi về sau.",
    DressNote: "Ví Dụ: Váy Công Chúa",
  },
  labels: birthdayLabels,
  sample: kidBirthday,
};
export default function BirthdayCastleLilac({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="gate" art={{ hero: <Castle />, divider: <Sparkles />, closing: <Castle />, fall: <Star />, placeholder: <Castle /> }} />;
}