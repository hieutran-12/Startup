'use client';
import { birthdayLabels, kidBirthday } from '../copy';
import { type DesignProps, CardPage } from '../Card';
import { Crown, Sparkles } from '../art/birthday';
import type { CardMeta } from '../kit';
import { Star } from '../art/common';
export const meta: CardMeta = {
  css: '/templates/styles/BirthdayCrownPurple.css',
  bodyClass: 'BirthdayCrownPurple',
  product: 'birthday',
  texts: {
    Greeting: "Little Princess",
    T1: "Trân Trọng Mời Bạn Đến Dự Tiệc Của Công Chúa Nhỏ",
    T2: "Lời Mời Hoàng Gia",
    T3: "Lâu đài nhỏ của bé sẽ mở cửa đón bạn. Hãy đến cùng chúc mừng công chúa thêm một tuổi thật xinh!",
    T4: "Dạ Tiệc Hoàng Gia",
    T5: "Khoảnh Khắc Lấp Lánh",
    T6: "Cảm ơn bạn đã đến làm bữa tiệc thêm lung linh.",
    DressNote: "Ví Dụ: Váy Công Chúa Tông Tím Hoặc Hồng",
  },
  labels: birthdayLabels,
  sample: kidBirthday,
};
export default function BirthdayCrownPurple({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="oval" art={{ hero: <Crown />, divider: <Sparkles />, closing: <Crown />, fall: <Star />, placeholder: <Crown /> }} />;
}