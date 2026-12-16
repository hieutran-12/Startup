'use client';
import { birthdayLabels, womanBirthday } from '../copy';
import { type DesignProps, CardPage } from '../Card';
import { Leaves, Petal, Rose } from '../art/common';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/BirthdayGardenRose.css',
  bodyClass: 'BirthdayGardenRose',
  product: 'birthday',
  texts: {
    Greeting: "Happy Birthday",
    T1: "Mời Bạn Đến Dự Tiệc Sinh Nhật Trong Vườn Hồng",
    T2: "Lời Mời",
    T3: "Giữa khu vườn hoa nở, mình mong được cùng bạn đón thêm một tuổi mới thật dịu dàng.",
    T4: "Buổi Tiệc",
    T5: "Góc Vườn",
    T6: "Cảm ơn bạn đã đến làm khu vườn thêm rộn ràng.",
    DressNote: "Ví Dụ: Váy Hoa, Tông Kem",
  },
  labels: birthdayLabels,
  sample: womanBirthday,
};
export default function BirthdayGardenRose({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="gate" art={{ hero: <Rose />, divider: <Leaves />, closing: <Rose />, fall: <Petal />, placeholder: <Rose /> }} />;
}