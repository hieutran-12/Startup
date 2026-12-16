'use client';
import { babyBirthday, birthdayLabels } from '../copy';
import { Bunting, Star, Teddy } from '../art/common';
import { type DesignProps, CardPage } from '../Card';
import { Balloons } from '../art/birthday';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/BirthdayTeddyBeige.css',
  bodyClass: 'BirthdayTeddyBeige',
  product: 'birthday',
  texts: {
    Greeting: "Happy 1st Birthday",
    T1: "Mời Bạn Đến Dự Tiệc Thôi Nôi Của Bé",
    T2: "Bé Tròn Một Tuổi",
    T3: "Một năm đầu đời thật đáng yêu đã trôi qua. Bố mẹ mong được đón bạn đến chung vui & chúc phúc cho bé.",
    T4: "Tiệc Thôi Nôi",
    T5: "Một Năm Đầu Đời",
    T6: "Cảm ơn bạn đã yêu thương & chúc phúc cho bé.",
    DressNote: "Ví Dụ: Tông Be, Nâu Nhạt",
  },
  labels: birthdayLabels,
  sample: babyBirthday,
};
export default function BirthdayTeddyBeige({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="badge" art={{ hero: <Teddy />, divider: <Bunting />, closing: <Balloons />, fall: <Star />, placeholder: <Teddy /> }} />;
}