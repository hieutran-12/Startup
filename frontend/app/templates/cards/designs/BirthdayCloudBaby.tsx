'use client';
import { babyBirthday, birthdayLabels } from '../copy';
import { type DesignProps, CardPage } from '../Card';
import { Cloud, Star } from '../art/common';
import { Sparkles } from '../art/birthday';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/BirthdayCloudBaby.css',
  bodyClass: 'BirthdayCloudBaby',
  product: 'birthday',
  texts: {
    Greeting: "Sweet Dreams",
    T1: "Mời Bạn Đến Dự Tiệc Thôi Nôi Của Bé",
    T2: "Thân Mời",
    T3: "Bé yêu đã tròn một tuổi! Bố mẹ trân trọng mời bạn đến chung vui trong ngày thật đặc biệt này.",
    T4: "Tiệc Thôi Nôi",
    T5: "Những Giấc Mơ Của Bé",
    T6: "Cảm ơn bạn đã đến chúc phúc cho bé.",
    DressNote: "Ví Dụ: Tông Xanh, Trắng",
  },
  labels: birthdayLabels,
  sample: babyBirthday,
};
export default function BirthdayCloudBaby({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="scallop" art={{ hero: <Cloud />, divider: <Sparkles />, closing: <Cloud />, fall: <Star />, placeholder: <Star /> }} />;
}