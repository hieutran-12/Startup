'use client';
import { type FormEvent, type ReactNode, createContext, use, useEffect, useRef, useState } from 'react';
import { maxPeople, tidy } from './text';
import { useGuestbook } from './Guestbook';
type FormState = { busy: boolean; sent: boolean; people: number; setPeople: (people: number) => void };
const FormContext = createContext<FormState>({ busy: false, sent: false, people: 0, setPeople: () => undefined });
const paint = (form: HTMLFormElement) => form.querySelectorAll('.ant-radio').forEach((dot) => dot.classList.toggle('ant-radio-checked', !!dot.querySelector('input')?.checked));
export function ReplyForm({ className, children }: { className: string; children: ReactNode }) {
  const { card, book, say } = useGuestbook();
  const form = useRef<HTMLFormElement>(null);
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);
  const [people, setPeople] = useState(0);
  const mine = book.mine;
  const guestName = card?.guestName ?? '';
  useEffect(() => {
    const fields = form.current;
    if (!fields) return;
    const name = fields.elements.namedItem('rsvp-name') as HTMLInputElement | null;
    if (name && (mine?.name || guestName)) name.value = mine?.name ?? guestName;
    if (!mine) return;
    fields.querySelectorAll<HTMLInputElement>('[name=coming]').forEach((radio) => {
      radio.checked = (radio.value === 'yes') === mine.coming;
    });
    paint(fields);
    setPeople(mine.people);
    setSent(true);
  }, [mine, guestName]);
  const change = (e: FormEvent<HTMLFormElement>) => {
    paint(e.currentTarget);
    setSent(false);
  };
  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (busy) return;
    const fields = e.currentTarget;
    const values = new FormData(fields);
    const name = tidy(String(values.get('rsvp-name') ?? ''));
    const contact = tidy(String(values.get('rsvp-contact') ?? ''));
    if (!name) {
      say('Cho Hai Bạn Biết Tên Của Bạn Nhé');
      (fields.elements.namedItem('rsvp-name') as HTMLInputElement | null)?.focus();
      return;
    }
    const coming = values.get('coming') === 'yes';
    setBusy(true);
    const problem = await book.sendReply({ name: contact && !name.includes(contact) ? `${name} (${contact})` : name, coming, people: coming ? Math.max(1, people) : 0 });
    setBusy(false);
    setSent(!problem);
    say(problem ?? (coming ? 'Đã Gửi. Hẹn Gặp Bạn!' : 'Đã Gửi. Cảm Ơn Bạn Đã Báo Tin'));
  };
  return (
    <FormContext value={{ busy, sent, people, setPeople }}>
      <form ref={form} className={className} onSubmit={(e) => void submit(e)} onChange={change} noValidate data-edit={card?.edit ? 'guestbook:replies' : undefined}>
        {children}
      </form>
    </FormContext>
  );
}
export function PeopleField({ children }: { children: ReactNode }) {
  const { people, setPeople } = use(FormContext);
  return (
    <>
      <div className="ant-select-placeholder" style={people ? { color: 'inherit' } : undefined}>{people ? `${people} Người` : children}</div>
      <select className="ant-select-input" id="rsvp-attendee-count" style={{ width: '100%', opacity: 0, zIndex: 2, cursor: 'pointer' }} value={people || ''} onChange={(e) => setPeople(Number(e.target.value))}>
        <option value="" disabled>
          Chọn Số Người
        </option>
        {Array.from({ length: maxPeople }, (_, i) => (
          <option key={i} value={i + 1}>{`${i + 1} Người`}</option>
        ))}
      </select>
    </>
  );
}
export function ReplyButton({ className, children }: { className: string; children: ReactNode }) {
  const { busy, sent } = use(FormContext);
  return (
    <button className={className} type="submit" disabled={busy}>
      {busy ? 'Đang Gửi...' : sent ? 'Đã Gửi' : children}
    </button>
  );
}