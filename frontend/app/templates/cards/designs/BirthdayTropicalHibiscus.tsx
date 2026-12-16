'use client';
import { Hibiscus, Leaves, Petal } from '../art/common';
import { adultBirthday, birthdayLabels } from '../copy';
import { type DesignProps, CardPage } from '../Card';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/BirthdayTropicalHibiscus.css',
  bodyClass: 'BirthdayTropicalHibiscus',
  product: 'birthday',
  texts: {
    Greeting: "Aloha!",
    T1: "Mời Bạn Đến Bữa Tiệc Sinh Nhật Nhiệt Đới",
    T2: "Lời Mời Mùa Hè",
    T3: "Nước dừa mát lạnh, nhạc sôi động & nắng vàng rực rỡ. Đến quẩy sinh nhật cùng mình nhé!",
    T4: "Tiệc Bãi Biển",
    T5: "Những Ngày Nắng",
    T6: "Cảm ơn bạn đã mang nắng đến bữa tiệc!",
    DressNote: "Ví Dụ: Sơ Mi Hoa, Váy Maxi",
  },
  labels: birthdayLabels,
  sample: adultBirthday,
};
export default function BirthdayTropicalHibiscus({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="tape" art={{ hero: <Hibiscus />, divider: <Leaves />, closing: <Hibiscus />, fall: <Petal />, placeholder: <Hibiscus /> }} />;
}