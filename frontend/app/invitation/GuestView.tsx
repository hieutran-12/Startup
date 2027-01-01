'use client';
import { InvitationRender, type PublicInvitationDTO, type RecipientSide, publicService } from './InvitationView';
import { APIError, NotFoundPage, getErrorMessage, useAuth, useCallAPI } from '@/app/_components/shared';
import { Alert, Container, Skeleton, TextInput } from '@mantine/core';
import { type FormEvent, useEffect, useRef, useState } from 'react';
import UI from '@/app/_components/shared.module.css';
import styles from './SecretGate.module.css';
import { type Gate, isGate } from './gate';
const answerKey = (slug: string) => `cardAnswer:${slug}`;
const fetchGuest = (signal: AbortSignal, slug: string, side: RecipientSide | undefined, guest: string | undefined) => publicService.get(slug, side, guest, signal).then((r) => r.data);
const openCard = (signal: AbortSignal, slug: string, answer: string) => publicService.open(slug, answer, signal).then((r) => r.data);
function useSeen(slug: string, shown: boolean) {
  const { checking } = useAuth();
  const sent = useRef(false);
  useEffect(() => {
    if (!shown || checking || sent.current) return;
    sent.current = true;
    void publicService.seen(slug).catch(() => undefined);
  }, [slug, shown, checking]);
}
function SecretGate({ slug, question, onOpen }: { slug: string; question: string; onOpen: (inv: PublicInvitationDTO) => void }) {
  const [answer, setAnswer] = useState('');
  const call = useCallAPI(openCard);
  const { run } = call;
  useEffect(() => {
    const saved = window.sessionStorage.getItem(answerKey(slug));
    if (!saved) return;
    void run(slug, saved).then((inv) => {
      if (inv) onOpen(inv);
      else window.sessionStorage.removeItem(answerKey(slug));
    });
  }, [slug, run, onOpen]);
  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const value = answer.trim();
    if (!value) return;
    const inv = await run(slug, value);
    if (!inv) return;
    window.sessionStorage.setItem(answerKey(slug), value);
    onOpen(inv);
  };
  return (
    <section className={styles.gate}>
      <form className={styles.card} onSubmit={(e) => void submit(e)}>
        <p className={styles.eyebrow}>
          <span className={styles.rule} aria-hidden="true" />
          Thiệp Riêng Tư
        </p>
        <h1 className={styles.title}>
          Một Câu Hỏi Nhỏ <em>Trước Khi Mở Thiệp</em>
        </h1>
        <p className={styles.question}>{question}</p>
        <TextInput classNames={{ input: styles.input }} aria-label="Câu Trả Lời" placeholder="Câu Trả Lời Của Bạn" maxLength={100} autoComplete="off" value={answer} onChange={(e) => setAnswer(e.currentTarget.value)} />
        <p className={styles.hint}>Không Phân Biệt Chữ Hoa, Dấu & Khoảng Trắng</p>
        {getErrorMessage(call.error) && <p className={UI.error}>{getErrorMessage(call.error)}</p>}
        <button type="submit" className={`${UI.btn} ${UI.primary}`} disabled={call.loading || !answer.trim()}>
          {call.loading ? 'Đang Mở...' : 'Mở Thiệp'}
        </button>
      </form>
    </section>
  );
}
export function GuestView({ slug, side, guest, initial }: { slug: string; side: RecipientSide | undefined; guest: string | undefined; initial: PublicInvitationDTO | Gate | null }) {
  const call = useCallAPI(fetchGuest);
  const { run } = call;
  const [opened, setOpened] = useState<PublicInvitationDTO | null>(null);
  useEffect(() => {
    if (!initial) void run(slug, side, guest);
  }, [slug, side, guest, initial, run]);
  useSeen(slug, !!opened || !!(initial && !isGate(initial)) || !!call.data);
  if (opened) return <InvitationRender inv={opened} watermark={false} motion code={guest} />;
  if (initial && isGate(initial)) return <SecretGate slug={slug} question={initial.question} onOpen={setOpened} />;
  if (call.error instanceof APIError && call.error.code === 'secretRequired') return <SecretGate slug={slug} question={call.error.message} onOpen={setOpened} />;
  const data = initial ?? call.data;
  if (call.error instanceof APIError && call.error.status === 404) return <NotFoundPage />;
  if (call.error) {
    return (
      <Container size="sm" py="xl">
        <Alert color="red" title="Không Mở Được Thiệp">
          {getErrorMessage(call.error)}
        </Alert>
      </Container>
    );
  }
  if (!data) {
    return (
      <Container size="sm" py="xl">
        <Skeleton h={480} radius="md" />
      </Container>
    );
  }
  return <InvitationRender inv={data} watermark={false} motion code={guest} />;
}