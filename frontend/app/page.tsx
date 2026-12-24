import { JsonLd, homeGraph, pageMeta, templateCount } from '@/app/seo';
import { loadPrices } from '@/app/loadPrices';
import { HomeView } from '@/app/HomeView';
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