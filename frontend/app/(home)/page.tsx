import { JsonLd, homeGraph, pageMeta, templateCount } from '@/app/_lib/seo';
import { loadPrices } from '@/app/_lib/loadPrices';
import { HomeView } from './HomeView';
import type { Metadata } from 'next';
export const metadata: Metadata = { ...pageMeta('/', 'Thiệp Cưới Online Đẹp, Tạo Miễn Phí Trong Vài Phút', `Tạo Thiệp Cưới Online Với Hơn ${templateCount} Mẫu Đẹp, Xem Trước Miễn Phí. Gửi Thiệp Mời Cưới Qua Zalo, Messenger Bằng 1 Đường Link, Có Chỉ Đường & Đếm Ngược`), title: { absolute: 'Thiệp Cưới Online Đẹp, Tạo Miễn Phí Trong Vài Phút · Vows' } };
export default async function HomePage() {
  const { packs } = await loadPrices();
  return (
    <>
      <JsonLd data={homeGraph(packs)} />
      <HomeView />
    </>
  );
}