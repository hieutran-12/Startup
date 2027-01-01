import type { PublicInvitationDTO, RecipientSide } from './InvitationView';
import { shareImagePath } from './shareImage';
import { createHash } from 'crypto';
import { productByKey } from '@/app/_lib/products';
import { APIOrigin } from '@/app/_lib/environment';
import type { Gate } from './gate';
import { cache } from 'react';
const weekdays = ['Chủ Nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];
export const gateImage = '/media/shareCard.jpg';
export { type Gate, isGate } from './gate';
export const sideBySlug: Record<string, RecipientSide> = { groom: 'groom', bride: 'bride' };
export const loadInvitation = cache(async (slug: string, side: RecipientSide | undefined, guest: string | undefined): Promise<PublicInvitationDTO | Gate | null | undefined> => {
  const query = new URLSearchParams({ ...(side ? { side } : {}), ...(guest ? { to: guest } : {}) });
  try {
    const response = await fetch(`${APIOrigin}/api/public/invitations/${encodeURIComponent(slug)}?${query}`, { cache: 'no-store', signal: AbortSignal.timeout(4000) });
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
const shareImageOf = (inv: PublicInvitationDTO, guest: string | undefined, parts: string[]) => ({ image: shareImagePath(inv.slug, inv.side, inv.guestName ? (guest ?? null) : null, createHash('sha256').update(JSON.stringify([inv.guestName, ...parts])).digest('hex').slice(0, 10)), size: { width: 1200, height: 630 } });
export function shareInfo(inv: PublicInvitationDTO, guest?: string) {
  const main = mainEvent(inv);
  const when = main?.eventDate ? [main.startTime?.slice(0, 5), formatDay(main.eventDate)].filter(Boolean).join(' · ') : '';
  const where = main ? main.venueName?.trim() || main.address?.trim() || '' : '';
  const imageID = inv.coverMediaID ?? inv.gallery[0] ?? inv.groomPhotoMediaID ?? inv.bridePhotoMediaID;
  const image = (imageID && inv.mediaByID[imageID]?.URL) || productByKey[inv.product].shareImage;
  if (inv.product === 'birthday') {
    const name = nameOf(inv.content.celebrant);
    const party = `Tiệc Sinh Nhật${name ? ` ${name}` : ''}`;
    const description = [`Trân Trọng Kính Mời ${inv.guestName ?? 'Bạn'} Đến Dự ${party}`, when, where].filter(Boolean).join(' · ');
    return { title: inv.guestName ? `Thân Mời ${inv.guestName} · ${party}` : name ? `Thiệp Mời Sinh Nhật ${name}` : 'Thiệp Mời Sinh Nhật', description, ...shareImageOf(inv, guest, [name, when, image]) };
  }
  if (inv.product !== 'wedding') {
    const product = productByKey[inv.product];
    const sender = inv.content.card.sender?.trim();
    const recipient = inv.content.card.recipient?.trim();
    return { title: recipient ? `${product.name} Gửi ${recipient}` : product.name, description: `${sender || 'Một Người Đặc Biệt'} Gửi Bạn Một Tấm Thiệp Nhân Dịp ${product.occasion.split(' · ')[0]}`, image, size: undefined };
  }
  const couple = [nameOf(inv.content.couple.groom), nameOf(inv.content.couple.bride)].filter(Boolean);
  const title = couple.length === 2 && inv.side === 'bride' ? `${couple[1]} & ${couple[0]}` : couple.join(' & ');
  const description = [`Trân Trọng Kính Mời ${inv.guestName ?? 'Bạn'} Đến Dự Lễ Cưới Của ${title || 'Chúng Tôi'}`, when, where].filter(Boolean).join(' · ');
  return { title: inv.guestName ? `Thân Mời ${inv.guestName} · Lễ Cưới ${title}`.trim() : title ? `Thiệp Cưới ${title}` : 'Thiệp Cưới', description, ...shareImageOf(inv, guest, [title, when, image]) };
}