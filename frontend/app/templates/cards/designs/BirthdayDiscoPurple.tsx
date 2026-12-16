'use client';
import { birthdayLabels, teenBirthday } from '../copy';
import { DiscoBall, Sparkles } from '../art/birthday';
import { type DesignProps, CardPage } from '../Card';
import type { CardMeta } from '../kit';
import { Star } from '../art/common';
export const meta: CardMeta = {
  css: '/templates/styles/BirthdayDiscoPurple.css',
  bodyClass: 'BirthdayDiscoPurple',
  product: 'birthday',
  texts: {
    Greeting: "Dance All Night",
    T1: "Mời Bạn Đến Quẩy Hết Mình Trong Đêm Sinh Nhật",
    T2: "Vé Vào Cửa",
    T3: "Đèn đã lên, nhạc đã bật. Mặc thật chất & sẵn sàng nhảy tới sáng nhé!",
    T4: "Đêm Disco",
    T5: "Ánh Đèn Sân Khấu",
    T6: "Hẹn bạn trên sàn nhảy!",
    DressNote: "Ví Dụ: Lấp Lánh, Kim Tuyến, Càng Chói Càng Tốt",
  },
  labels: birthdayLabels,
  sample: teenBirthday,
};
export default function BirthdayDiscoPurple({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="ticket" art={{ hero: <DiscoBall />, divider: <Sparkles />, closing: <DiscoBall />, fall: <Star />, placeholder: <DiscoBall /> }} />;
}