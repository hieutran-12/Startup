'use client';
import { adultBirthday, birthdayLabels } from '../copy';
import { Corner, Flourish, Star } from '../art/common';
import { type DesignProps, CardPage } from '../Card';
import { Crown } from '../art/birthday';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/BirthdayCrownRoyal.css',
  bodyClass: 'BirthdayCrownRoyal',
  product: 'birthday',
  texts: {
    Greeting: "King & Queen Of The Day",
    T1: "Trân Trọng Kính Mời Bạn Đến Dự Dạ Tiệc Sinh Nhật",
    T2: "Thư Mời Hoàng Gia",
    T3: "Hôm nay là ngày của mình, & mình muốn có bạn bên cạnh trong buổi dạ tiệc thật đặc biệt này.",
    T4: "Dạ Tiệc Hoàng Gia",
    T5: "Khoảnh Khắc",
    T6: "Cảm ơn bạn đã đến tôn vinh ngày đặc biệt của mình.",
    DressNote: "Ví Dụ: Đen, Vàng, Đỏ Rượu",
  },
  labels: birthdayLabels,
  sample: adultBirthday,
};
export default function BirthdayCrownRoyal({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="diamond" art={{ hero: <Crown />, divider: <Flourish />, closing: <Crown />, fall: <Star />, corner: <Corner />, placeholder: <Crown /> }} />;
}