'use client';
import { type DesignProps, CardPage } from '../Card';
import { Compass, Ruler } from '../art/teachersDay';
import { cardLabels, sampleFor } from '../copy';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/TeachersDayCompassBlue.css',
  bodyClass: 'TeachersDayCompassBlue',
  product: 'teachersDay',
  texts: {
    Greeting: "Happy Teachers' Day",
    T1: "Cảm Ơn Thầy Cô, Người Vẽ Nên Con Đường",
    T2: "Lời Tri Ân",
    T4: "Lời Mời Gặp Mặt",
    T5: "Những Bài Học Đáng Nhớ",
    T6: "Thầy cô là chiếc compa vẽ nên vòng tròn tri thức của chúng em.",
  },
  labels: cardLabels(false),
  sample: () => sampleFor('teachersDay'),
};
export default function TeachersDayCompassBlue({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="offset" art={{ hero: <Compass />, divider: <Ruler />, closing: <Compass />, placeholder: <Compass /> }} />;
}