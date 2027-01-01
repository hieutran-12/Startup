import { JsonLd, homeGraph, pageMeta, templateCount } from '@/app/_lib/seo';
import { loadPrices } from '@/app/_lib/loadPrices';
import { templatesOf, withFeatured } from '@/app/templates/catalog';
import { loadFeatured } from '@/app/templates/featured';
import { HomeView } from './HomeView';
import type { Metadata } from 'next';
export const metadata: Metadata = { ...pageMeta('/', 'Thiệp Cưới Online Đẹp, Tạo Miễn Phí Trong Vài Phút', `Tạo Thiệp Cưới Online Với Hơn ${templateCount} Mẫu Đẹp, Xem Trước Miễn Phí. Gửi Thiệp Mời Cưới Qua Zalo, Messenger Bằng 1 Đường Link, Có Chỉ Đường & Đếm Ngược`), title: { absolute: 'Thiệp Cưới Online Đẹp, Tạo Miễn Phí Trong Vài Phút · Vows' } };
const showcase = ['BaroqueV2DarkRed', 'LotusV2Green', 'AppliqueLaceWhite', 'SageGarden', 'GlassGardenBlue', 'DragonPhoenixV3Red', 'ThiepCuoi06Pre', 'RoyalV2Green', 'MinimalismBrown', 'BaroqueV2DarkBlue', 'DoubleHappinessGreen'];
export default async function HomePage() {
  const [{ costs, packs }, order] = await Promise.all([loadPrices(), loadFeatured()]);
  const entries = withFeatured(templatesOf('wedding'), order);
  const chosen = [...entries.filter((entry) => entry.featured), ...showcase.flatMap((key) => entries.find((entry) => entry.key === key) ?? [])];
  const templates = [...new Set(chosen)].slice(0, showcase.length).map(({ key, name, tags }) => ({ key, name, note: tags.slice(0, 3).join(' · ') }));
  return (
    <>
      <JsonLd data={homeGraph(packs)} />
      <HomeView templates={templates} count={Math.floor(entries.length / 10) * 10} cost={costs.wedding} />
    </>
  );
}