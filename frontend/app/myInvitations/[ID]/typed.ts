import { type ContentPatch, type InvitationDTO, clean, cleanText, lineError, textError } from '@/app/invitation/API';
import type { PersonDTO, PublicInvitationDTO, RecipientSide } from '@/app/invitation/InvitationView';
import type { TypeSpot } from '@/app/invitation/typing';
export type Typed = Record<string, string | null>;
type TypedEvent = { ID: string; displayName: string; eventName: string | null; venueName: string | null; address: string | null };
type EventPart = 'eventName' | 'venueName' | 'address';
const limits: Record<string, number> = { fullName: 100, displayName: 40, father: 100, mother: 100, familyAddress: 300, hostName: 200, sender: 100, recipient: 100, message: 3000, eventName: 120, venueName: 200, address: 500 };
const maxText = 1000;
const maxCaption = 120;
const fold = (text: string | null | undefined) => (text ?? '').normalize('NFC').replace(/\s+/gu, '').toLocaleLowerCase('vi');
const partOf = (key: string) => key.split(':');
const isText = (key: string) => key.startsWith('text:') || key === 'card:message';
const maxOf = (key: string) => (key.startsWith('text:') ? maxText : key.startsWith('caption:') ? maxCaption : (limits[partOf(key).at(-1) ?? ''] ?? maxCaption));
export const typedError = (key: string, value: string) => (isText(key) ? textError(value, maxOf(key)) : lineError(value, maxOf(key)));
export const typedValue = (key: string, value: string) => (isText(key) ? cleanText(value) : clean(value));
const personValue = (person: PersonDTO, field: string) => (field === 'father' || field === 'mother' ? person[field]?.fullName : person[field as 'fullName' | 'displayName' | 'familyAddress']) ?? null;
export function storedValue(key: string, { content }: InvitationDTO, events: TypedEvent[]): string | null {
  const [head, part, field] = partOf(key);
  if (head === 'text') return content.texts[part] ?? null;
  if (head === 'person') return personValue(content.couple[part as RecipientSide], field);
  if (head === 'celebrant') return content.celebrant[part as 'fullName'] ?? null;
  if (head === 'card') return content.card[part as 'sender'] ?? null;
  if (head === 'caption') return content.photoCaptions?.[part] ?? null;
  return events.find((event) => event.ID === part)?.[field as EventPart] ?? null;
}
export function spotOf(target: string, shown: string, invitation: InvitationDTO, events: TypedEvent[], typed: Typed): TypeSpot | null {
  const [head, part, field] = partOf(target);
  const read = (key: string) => (key in typed ? typed[key] : storedValue(key, invitation, events));
  const spot = (key: string, fallback = ''): TypeSpot => ({ key, value: read(key) ?? fallback, max: maxOf(key), isDefault: read(key) === null, canBreak: isText(key) });
  const locked = invitation.unlockedAt !== null;
  const fits = (value: string | null) => !value || fold(value).includes(fold(shown)) || fold(shown) === `cố${fold(value)}`;
  if (head === 'text') return spot(target, shown.trim());
  if (head === 'caption' && part) return spot(target);
  if (head === 'person') {
    if (!(field in limits) || (locked && (field === 'fullName' || field === 'displayName'))) return null;
    const value = read(target);
    const full = field === 'displayName' ? read(`person:${part}:fullName`) : null;
    return fits(value ?? full) ? spot(target, full ?? '') : null;
  }
  if (head === 'celebrant' || head === 'card') {
    if (!(part in limits) || (locked && part !== 'hostName' && part !== 'message')) return null;
    const full = target === 'celebrant:displayName' ? read('celebrant:fullName') : null;
    const value = read(target) ?? full;
    return !value || fold(value) === fold(shown) ? spot(target, full ?? '') : null;
  }
  const event = head === 'event' && events.find((item) => item.ID === part);
  if (!event) return null;
  if (field === 'name') return spot(`event:${part}:eventName`, event.displayName);
  if (field !== 'address') return null;
  const name = (['venueName', 'address'] as const).find((item) => fold(read(`event:${part}:${item}`)) === fold(shown));
  return name ? spot(`event:${part}:${name}`) : null;
}
export function typedPatch(key: string, value: string | null): ContentPatch {
  const [head, part, field] = partOf(key);
  if (head === 'text') return { texts: { [part]: value } };
  if (head === 'caption') return { photoCaptions: { [part]: value } };
  if (head === 'person') return { couple: { [part]: { [field]: field === 'father' || field === 'mother' ? { fullName: value } : value } } } as unknown as ContentPatch;
  return { [head]: { [part]: value } };
}
export function withTyped(inv: PublicInvitationDTO, typed: Typed): PublicInvitationDTO {
  const next = { ...inv, content: { ...inv.content, texts: { ...inv.content.texts }, couple: { ...inv.content.couple }, photoCaptions: { ...inv.content.photoCaptions } } };
  for (const [key, value] of Object.entries(typed)) {
    const [head, part, field] = partOf(key);
    if (head === 'text') {
      if (value === null) delete next.content.texts[part];
      else next.content.texts[part] = value;
    } else if (head === 'caption') next.content.photoCaptions[part] = value;
    else if (head === 'person') {
      const side = part as RecipientSide;
      const person = next.content.couple[side];
      next.content.couple[side] = { ...person, [field]: field === 'father' || field === 'mother' ? { ...person[field], fullName: value } : value };
    } else if (head === 'celebrant') next.content.celebrant = { ...next.content.celebrant, [part]: value };
    else if (head === 'card') next.content.card = { ...next.content.card, [part]: value };
    else next.events = next.events.map((event) => (event.ID !== part ? event : { ...event, [field]: value, ...(field === 'eventName' && value ? { displayName: value } : {}) }));
  }
  return next;
}