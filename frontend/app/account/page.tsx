'use client';
import { type UserDTO, PasswordRules, authService, getErrorMessage, isPasswordValid, normalizeUsername, routes, useAuth, useCallAPI, usernameError } from '@/app/_components/shared';
import { type FormEvent, type ReactNode, useCallback, useEffect, useState } from 'react';
import { Button, PasswordInput, Skeleton, TextInput } from '@mantine/core';
import { formatDay } from '@/app/invitation/API';
import { creditText } from './packs';
import styles from './page.module.css';
import Link from 'next/link';
const fetchMe = (signal: AbortSignal): Promise<UserDTO> => authService.me(signal).then((r) => r.data);
function Row({ label, value }: { label: string; value: ReactNode }) {
  return (
    <div className={styles.row}>
      <span className={styles.label}>{label}</span>
      <span className={styles.value}>{value}</span>
    </div>
  );
}
function UsernameForm({ profile, onSaved }: { profile: UserDTO; onSaved: (DTO: UserDTO) => void }) {
  const [username, setUsername] = useState(profile.username);
  const [done, setDone] = useState(false);
  const save = useCallAPI((_signal, value: string) => authService.updateUsername(value).then((r) => r.data));
  const error = usernameError(username);
  const changed = normalizeUsername(username) !== profile.username;
  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setDone(false);
    const DTO = await save.run(normalizeUsername(username));
    if (DTO) {
      onSaved(DTO);
      setUsername(DTO.username);
      setDone(true);
    }
  };
  return (
    <form className={styles.form} onSubmit={(e) => void onSubmit(e)}>
      <h2 className={styles.heading}>Tên Đăng Nhập</h2>
      <TextInput label="Tên Đăng Nhập" autoComplete="username" autoCapitalize="none" maxLength={30} value={username} error={error} onChange={(e) => { setUsername(e.currentTarget.value); setDone(false); }} />
      {getErrorMessage(save.error) && <p className={styles.error}>{getErrorMessage(save.error)}</p>}
      {done && <p className={styles.ok}>Đã Đổi Tên Đăng Nhập</p>}
      <Button type="submit" loading={save.loading} disabled={!changed || !!error || !username.trim()} className={styles.action}>
        Lưu Tên Đăng Nhập
      </Button>
    </form>
  );
}
function PasswordForm({ profile, onSaved }: { profile: UserDTO; onSaved: () => void }) {
  const [current, setCurrent] = useState('');
  const [next, setNext] = useState('');
  const [confirm, setConfirm] = useState('');
  const [done, setDone] = useState(false);
  const save = useCallAPI((_signal, body: { currentPassword?: string; newPassword: string }) => authService.changePassword(body).then(() => true));
  const mismatch = confirm.length > 0 && confirm !== next;
  const canSubmit = (!profile.hasPassword || current.length > 0) && isPasswordValid(next) && confirm.length > 0 && !mismatch;
  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setDone(false);
    const ok = await save.run(profile.hasPassword ? { currentPassword: current, newPassword: next } : { newPassword: next });
    if (ok) {
      setCurrent('');
      setNext('');
      setConfirm('');
      setDone(true);
      onSaved();
    }
  };
  return (
    <form className={styles.form} onSubmit={(e) => void onSubmit(e)}>
      <h2 className={styles.heading}>{profile.hasPassword ? 'Đổi Mật Khẩu' : 'Đặt Mật Khẩu'}</h2>
      {!profile.hasPassword && <p className={styles.note}>Bạn Đang Đăng Nhập Bằng Google. Đặt Mật Khẩu Để Đăng Nhập Thêm Bằng Tên Đăng Nhập Hoặc Email</p>}
      {profile.hasPassword && <PasswordInput label="Mật Khẩu Hiện Tại" autoComplete="current-password" maxLength={128} value={current} onChange={(e) => setCurrent(e.currentTarget.value)} />}
      <PasswordInput label="Mật Khẩu Mới" autoComplete="new-password" maxLength={128} value={next} onChange={(e) => setNext(e.currentTarget.value)} />
      <PasswordRules password={next} />
      <PasswordInput label="Nhập Lại Mật Khẩu Mới" autoComplete="new-password" maxLength={128} value={confirm} error={mismatch ? 'Mật Khẩu Nhập Lại Chưa Khớp' : undefined} onChange={(e) => setConfirm(e.currentTarget.value)} />
      {getErrorMessage(save.error) && <p className={styles.error}>{getErrorMessage(save.error)}</p>}
      {done && <p className={styles.ok}>Đã Lưu Mật Khẩu</p>}
      <Button type="submit" loading={save.loading} disabled={!canSubmit} className={styles.action}>
        {profile.hasPassword ? 'Đổi Mật Khẩu' : 'Đặt Mật Khẩu'}
      </Button>
    </form>
  );
}
export default function AccountPage() {
  const { setProfile } = useAuth();
  const profile = useCallAPI(fetchMe);
  const [DTO, setDTO] = useState<UserDTO | null>(null);
  const { run } = profile;
  const loadProfile = useCallback(async () => {
    const d = await run();
    if (!d) return;
    setDTO(d);
    setProfile(d);
  }, [run, setProfile]);
  useEffect(() => {
    void loadProfile();
  }, [loadProfile]);
  const onUsername = (next: UserDTO) => {
    setDTO(next);
    setProfile(next);
  };
  return (
    <div className={styles.wrap}>
      <h1 className={styles.title}>Tài Khoản</h1>
      {profile.loading && !DTO && <Skeleton height={180} radius="xl" />}
      {getErrorMessage(profile.error) && <p className={styles.error}>{getErrorMessage(profile.error)}</p>}
      {DTO && (
        <div className={styles.columns}>
          <section className={styles.card}>
            <Row label="Tên Đăng Nhập" value={DTO.username} />
            <Row label="Email" value={DTO.email} />
            <Row label="Ngày Tham Gia" value={formatDay(DTO.createdAt)} />
            <Row label="Số Dư" value={<Link href={routes.wallet} className={styles.link}>{creditText(DTO.credits)} · Mở Ví</Link>} />
          </section>
          <section className={styles.card}>
            <UsernameForm profile={DTO} onSaved={onUsername} />
          </section>
          <section className={styles.card}>
            {DTO.isAdmin ? (
              <div className={styles.form}>
                <h2 className={styles.heading}>Mật Khẩu</h2>
                <p className={styles.note}>Đây Là Tài Khoản Quản Trị. Email & Mật Khẩu Được Đặt Trong Cấu Hình Máy Chủ, Không Đổi Được Ở Đây</p>
              </div>
            ) : (
              <PasswordForm profile={DTO} onSaved={() => setDTO({ ...DTO, hasPassword: true })} />
            )}
          </section>
        </div>
      )}
    </div>
  );
}