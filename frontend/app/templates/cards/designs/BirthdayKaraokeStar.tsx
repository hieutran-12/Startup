'use client';
import { birthdayLabels, teenBirthday } from '../copy';
import { type DesignProps, CardPage } from '../Card';
import { MusicStaff, Note } from '../art/common';
import { Microphone } from '../art/birthday';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/BirthdayKaraokeStar.css',
  bodyClass: 'BirthdayKaraokeStar',
  product: 'birthday',
  texts: {
    Greeting: "Sing It Loud!",
    T1: "Mời Bạn Đến Đêm Nhạc Sinh Nhật",
    T2: "Lời Mời Lên Sân Khấu",
    T3: "Micro đã sẵn, playlist đã đầy. Đến hát hết mình & mừng tuổi mới cùng mình nhé!",
    T4: "Đêm Nhạc",
    T5: "Những Bản Hit",
    T6: "Cảm ơn bạn đã cùng mình cháy hết mình!",
    DressNote: "Ví Dụ: Lấp Lánh, Phong Cách Ngôi Sao",
  },
  labels: birthdayLabels,
  sample: teenBirthday,
};
export default function BirthdayKaraokeStar({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="ring" art={{ hero: <Microphone />, divider: <MusicStaff />, closing: <Microphone />, fall: <Note />, placeholder: <Microphone /> }} />;
}