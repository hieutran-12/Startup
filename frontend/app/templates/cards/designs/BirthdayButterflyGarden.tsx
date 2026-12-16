'use client';
import { birthdayLabels, kidBirthday } from '../copy';
import { type DesignProps, CardPage } from '../Card';
import { Butterfly, Leaves } from '../art/common';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/BirthdayButterflyGarden.css',
  bodyClass: 'BirthdayButterflyGarden',
  product: 'birthday',
  texts: {
    Greeting: "Fly High",
    T1: "Mời Bạn Đến Khu Vườn Sinh Nhật Của Bé",
    T2: "Thân Mời",
    T3: "Bé sắp thêm một tuổi rồi! Mời bạn đến khu vườn của bé cùng chơi, cùng ăn bánh & ngắm bướm bay nhé.",
    T4: "Tiệc Trong Vườn",
    T5: "Khoảnh Khắc Của Bé",
    T6: "Cảm ơn bạn đã đến chung vui cùng bé!",
    DressNote: "Ví Dụ: Váy Hoa, Tông Pastel",
  },
  labels: birthdayLabels,
  sample: kidBirthday,
};
export default function BirthdayButterflyGarden({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="blob" art={{ hero: <Butterfly />, divider: <Leaves />, closing: <Butterfly />, fall: <Butterfly />, placeholder: <Butterfly /> }} />;
}