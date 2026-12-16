'use client';
import { Constellation, Moon, Star } from '../art/common';
import { adultBirthday, birthdayLabels } from '../copy';
import { type DesignProps, CardPage } from '../Card';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/BirthdayStarNight.css',
  bodyClass: 'BirthdayStarNight',
  product: 'birthday',
  texts: {
    Greeting: "Under The Stars",
    T1: "Mời Bạn Đến Dự Tiệc Sinh Nhật Dưới Bầu Trời Sao",
    T2: "Lời Mời",
    T3: "Một buổi tối dịu dàng dưới những vì sao, cùng những người bạn thân thương. Rất mong có bạn.",
    T4: "Đêm Hôm Ấy",
    T5: "Những Vì Sao",
    T6: "Cảm ơn bạn đã là một vì sao trong đời mình.",
    DressNote: "Ví Dụ: Tông Xanh Đêm, Bạc",
  },
  labels: birthdayLabels,
  sample: adultBirthday,
};
export default function BirthdayStarNight({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="oval" art={{ hero: <Moon />, divider: <Constellation />, closing: <Moon />, fall: <Star />, placeholder: <Star /> }} />;
}