'use client';
import { type DesignProps, CardPage } from '../Card';
import { cardLabels, sampleFor } from '../copy';
import { WineGlasses } from '../art/valentine';
import { Dot, Flourish } from '../art/common';
import type { CardMeta } from '../kit';
export const meta: CardMeta = {
  css: '/templates/styles/ValentineWineRose.css',
  bodyClass: 'ValentineWineRose',
  product: 'valentine',
  texts: {
    Greeting: "Cheers To Us",
    T1: "Nâng Ly Vì Hai Đứa Mình",
    T2: "Lời Mời Của Anh",
    T3: "Đã Bên Nhau",
    T4: "Hẹn Em Bữa Tối",
    T5: "Những Bữa Tối Kỷ Niệm",
    T6: "Vì em, vì mình, vì mãi mãi.",
  },
  labels: cardLabels(true),
  sample: () => sampleFor('valentine'),
};
export default function ValentineWineRose({ data }: DesignProps) {
  return <CardPage data={data} meta={meta} hero="oval" art={{ hero: <WineGlasses />, divider: <Flourish />, closing: <WineGlasses />, fall: <Dot />, placeholder: <WineGlasses /> }} />;
}