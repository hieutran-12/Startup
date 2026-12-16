import { gateImage, isGate, loadInvitation, shareInfo, sideBySlug } from '../../share';
import { GuestView } from '../../GuestView';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
type Props = { params: Promise<{ slug: string; side?: string[] }> };
async function resolve(params: Props['params']) {
  const { slug, side: sidePath } = await params;
  if (sidePath && (sidePath.length > 1 || !sideBySlug[sidePath[0]])) notFound();
  const sideSlug = sidePath?.[0];
  return { slug, sideSlug, side: sideSlug ? sideBySlug[sideSlug] : undefined };
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, sideSlug, side } = await resolve(params);
  const inv = await loadInvitation(slug, side);
  if (!inv) return { title: { absolute: 'Thiệp · Vows' }, robots: { index: false, follow: false } };
  const pageURL = `/invitation/${slug}${sideSlug ? `/${sideSlug}` : ''}`;
  const { title, description, image } = isGate(inv) ? { title: 'Bạn Có Một Tấm Thiệp', description: 'Trả Lời Một Câu Hỏi Nhỏ Để Mở Tấm Thiệp Dành Riêng Cho Bạn', image: gateImage } : shareInfo(inv);
  return {
    title: { absolute: title },
    description,
    robots: { index: false, follow: false },
    alternates: { canonical: pageURL },
    openGraph: { type: 'website', siteName: 'Vows', locale: 'vi_VN', url: pageURL, title, description, images: [{ url: image, alt: title }] },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
  };
}
export default async function PublicInvitationPage({ params }: Props) {
  const { slug, side } = await resolve(params);
  const inv = await loadInvitation(slug, side);
  if (inv === null) notFound();
  if (side && inv && !isGate(inv) && inv.product !== 'wedding') notFound();
  return <GuestView slug={slug} side={side} initial={inv ?? null} />;
}