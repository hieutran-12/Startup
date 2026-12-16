'use client';
import { MusicStaff, Note, Vinyl } from '../art/common';
import { adultBirthday, birthdayLabels } from '../copy';
import { type DesignProps, CardPage } from '../Card';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/BirthdayRetroVinyl.css',
  bodyClass: 'BirthdayRetroVinyl',
  product: 'birthday',
  texts: {
    Greeting: "Groovy Birthday",
    T1: "Mời Bạn Đến Đêm Nhạc Retro Sinh Nhật",
    T2: "Lời Mời Quẩy",
    T3: "Bật nhạc disco, xỏ giày platform & quay về thập niên 70 cùng mình nhé!",
    T4: "Đêm Retro",
    T5: "Những Bản Nhạc Cũ",
    T6: "Cảm ơn bạn đã cùng mình nhảy hết mình!",
    DressNote: "Ví Dụ: Phong Cách 70s, Quần Ống Loe",
  },
  labels: birthdayLabels,
  sample: adultBirthday,
};
export default function BirthdayRetroVinyl({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="ring" art={{ hero: <Vinyl />, divider: <MusicStaff />, closing: <Vinyl />, fall: <Note />, placeholder: <Vinyl /> }} />;
}