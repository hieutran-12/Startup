import { gateImage, isGate, loadInvitation, shareInfo, sideBySlug } from '../../share';
import { GuestView } from '../../GuestView';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
type Props = { params: Promise<{ slug: string; side?: string[] }>; searchParams: Promise<{ to?: string | string[] }> };
async function resolve({ params, searchParams }: Props) {
  const { slug, side: sidePath } = await params;
  if (sidePath && (sidePath.length > 1 || !sideBySlug[sidePath[0]])) notFound();
  const sideSlug = sidePath?.[0];
  const { to } = await searchParams;
  const guest = typeof to === 'string' && /^[0-9a-z]{1,20}$/.test(to) ? to : undefined;
  return { slug, sideSlug, guest, side: sideSlug ? sideBySlug[sideSlug] : undefined };
}
export async function generateMetadata(props: Props): Promise<Metadata> {
  const { slug, sideSlug, side, guest } = await resolve(props);
  const inv = await loadInvitation(slug, side, guest);
  if (!inv) return { title: { absolute: 'Thiệp · Vows' }, robots: { index: false, follow: false } };
  const pageURL = `/invitation/${slug}${sideSlug ? `/${sideSlug}` : ''}${!isGate(inv) && inv.guestName ? `?to=${guest}` : ''}`;
  const { title, description, image, size } = isGate(inv) ? { size: undefined, title: 'Bạn Có Một Tấm Thiệp', description: 'Trả Lời Một Câu Hỏi Nhỏ Để Mở Tấm Thiệp Dành Riêng Cho Bạn', image: gateImage } : shareInfo(inv, guest);
  return {
    title: { absolute: title },
    description,
    robots: { index: false, follow: false },
    alternates: { canonical: pageURL },
    openGraph: { type: 'website', siteName: 'Vows', locale: 'vi_VN', url: pageURL, title, description, images: [{ url: image, alt: title, ...size }] },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
  };
}
export default async function PublicInvitationPage(props: Props) {
  const { slug, side, guest } = await resolve(props);
  const inv = await loadInvitation(slug, side, guest);
  if (inv === null) notFound();
  if (side && inv && !isGate(inv) && inv.product !== 'wedding') notFound();
  return <GuestView slug={slug} side={side} guest={guest} initial={inv ?? null} />;
}