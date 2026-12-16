'use client';
import { Dot, Flourish, HoiAnLanterns } from '../art/common';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/VNWomensDayLanternHoiAn.css',
  bodyClass: 'VNWomensDayLanternHoiAn',
  product: 'vietnameseWomensDay',
  texts: {
    Greeting: "Hội An Về Đêm",
    T1: "Gửi Em Ánh Đèn Phố Hội",
    T2: "Lời Thương Gửi Em",
    T4: "Hẹn Em Dạo Phố",
    T5: "Những Chuyến Đi Cùng Nhau",
    T6: "Như ánh đèn lồng, em làm phố đêm anh sáng rực.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('vietnameseWomensDay'),
};
export default function VNWomensDayLanternHoiAn({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="frame" art={{ hero: <HoiAnLanterns />, divider: <Flourish />, closing: <HoiAnLanterns />, fall: <Dot />, placeholder: <HoiAnLanterns /> }} />;
}