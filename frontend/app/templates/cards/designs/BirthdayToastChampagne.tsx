'use client';
import { adultBirthday, birthdayLabels } from '../copy';
import { type DesignProps, CardPage } from '../Card';
import { Dot, Flourish } from '../art/common';
import { Toast } from '../art/birthday';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/BirthdayToastChampagne.css',
  bodyClass: 'BirthdayToastChampagne',
  product: 'birthday',
  texts: {
    Greeting: "Cheers!",
    T1: "Trân Trọng Kính Mời Bạn Đến Dự Tiệc Sinh Nhật",
    T2: "Cùng Nâng Ly",
    T3: "Một tuổi mới, một chương mới. Hãy đến cùng mình nâng ly, trò chuyện & tận hưởng một buổi tối thật đáng nhớ.",
    T4: "Buổi Tối Hôm Ấy",
    T5: "Những Khoảnh Khắc",
    T6: "Cảm ơn bạn đã luôn là một phần trong hành trình của mình.",
    DressNote: "Ví Dụ: Trang Phục Lịch Sự Tông Be Hoặc Trắng",
  },
  labels: birthdayLabels,
  sample: adultBirthday,
};
export default function BirthdayToastChampagne({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="split" art={{ hero: <Toast />, divider: <Flourish />, closing: <Toast />, fall: <Dot />, placeholder: <Toast /> }} />;
}