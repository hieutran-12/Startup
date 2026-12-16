import type { PublicInvitationDTO, RecipientSide } from './InvitationView';
import { productByKey } from '@/app/products';
import { APIOrigin } from '@/app/environment';
import { cache } from 'react';
const weekdays = ['Chủ Nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];
export const gateImage = '/media/shareCard.jpg';
export type Gate = { question: string };
export const isGate = (value: PublicInvitationDTO | Gate): value is Gate => 'question' in value;
export const sideBySlug: Record<string, RecipientSide> = { groom: 'groom', bride: 'bride' };
export const loadInvitation = cache(async (slug: string, side: RecipientSide | undefined): Promise<PublicInvitationDTO | Gate | null | undefined> => {
  try {
    const response = await fetch(`${APIOrigin}/api/public/invitations/${encodeURIComponent(slug)}${side ? `?side=${side}` : ''}`, { cache: 'no-store', signal: AbortSignal.timeout(4000) });
    if (response.status === 404) return null;
    if (response.status === 403) {
      const body = (await response.json()) as { error?: { code?: string; message?: string } };
      return body.error?.code === 'secretRequired' ? { question: body.error.message ?? '' } : undefined;
    }
    return response.ok ? ((await response.json()) as PublicInvitationDTO) : undefined;
  } catch {
    return undefined;
  }
});
const nameOf = (person: { displayName?: string | null; fullName?: string | null }) => person.displayName?.trim() || person.fullName?.trim() || '';
function formatDay(ISO: string) {
  const [y, m, d] = ISO.split('-').map(Number);
  return `${weekdays[new Date(Date.UTC(y, m - 1, d)).getUTCDay()]} · ${String(d).padStart(2, '0')}.${String(m).padStart(2, '0')}.${y}`;
}
function mainEvent(inv: PublicInvitationDTO) {
  if (inv.product !== 'wedding') return inv.events.find((e) => e.eventDate) ?? inv.events[0];
  return [...inv.events].reverse().find((e) => e.eventType === 'reception') ?? inv.events[inv.events.length - 1];
}
export function shareInfo(inv: PublicInvitationDTO) {
  const main = mainEvent(inv);
  const when = main?.eventDate ? [main.startTime?.slice(0, 5), formatDay(main.eventDate)].filter(Boolean).join(' · ') : '';
  const where = main ? main.venueName?.trim() || main.address?.trim() || '' : '';
  const imageID = inv.coverMediaID ?? inv.gallery[0] ?? inv.groomPhotoMediaID ?? inv.bridePhotoMediaID;
  const image = (imageID && inv.mediaByID[imageID]?.URL) || productByKey[inv.product].shareImage;
  if (inv.product === 'birthday') {
    const name = nameOf(inv.content.celebrant);
    const description = [`Trân Trọng Kính Mời Bạn Đến Dự Tiệc Sinh Nhật${name ? ` ${name}` : ''}`, when, where].filter(Boolean).join(' · ');
    return { title: name ? `Thiệp Mời Sinh Nhật ${name}` : 'Thiệp Mời Sinh Nhật', description, image };
  }
  if (inv.product !== 'wedding') {
    const product = productByKey[inv.product];
    const sender = inv.content.card.sender?.trim();
    const recipient = inv.content.card.recipient?.trim();
    return { title: recipient ? `${product.name} Gửi ${recipient}` : product.name, description: `${sender || 'Một Người Đặc Biệt'} Gửi Bạn Một Tấm Thiệp Nhân Dịp ${product.occasion.split(' · ')[0]}`, image };
  }
  const couple = [nameOf(inv.content.couple.groom), nameOf(inv.content.couple.bride)].filter(Boolean);
  const title = couple.length === 2 && inv.side === 'bride' ? `${couple[1]} & ${couple[0]}` : couple.join(' & ');
  const description = [`Trân Trọng Kính Mời Bạn Đến Dự Lễ Cưới Của ${title || 'Chúng Tôi'}`, when, where].filter(Boolean).join(' · ');
  return { title: title ? `Thiệp Cưới ${title}` : 'Thiệp Cưới', description, image };
}