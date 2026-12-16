'use client';
import { babyBirthday, birthdayLabels } from '../copy';
import { Bunting, Star, Teddy } from '../art/common';
import { type DesignProps, CardPage } from '../Card';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/BirthdayTeddyBlue.css',
  bodyClass: 'BirthdayTeddyBlue',
  product: 'birthday',
  texts: {
    Greeting: "Happy 1st Birthday",
    T1: "Mời Bạn Đến Dự Tiệc Thôi Nôi Của Bé",
    T2: "Bé Tròn Một Tuổi",
    T3: "Một năm đầu đời của bé đã trôi qua thật đáng yêu. Bố mẹ mong được đón bạn đến chung vui & chúc phúc cho bé.",
    T4: "Tiệc Thôi Nôi",
    T5: "Một Năm Đầu Đời",
    T6: "Cảm ơn bạn đã yêu thương & chúc phúc cho bé.",
    DressNote: "Ví Dụ: Tông Xanh Nhạt, Trắng",
  },
  labels: birthdayLabels,
  sample: babyBirthday,
};
export default function BirthdayTeddyBlue({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="ring" art={{ hero: <Teddy />, divider: <Bunting />, closing: <Teddy />, fall: <Star />, placeholder: <Teddy /> }} />;
}