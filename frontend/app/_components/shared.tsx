'use client';
import { IconCake, IconChristmasTree, IconConfetti, IconFlower, IconGift, IconHeart, IconPlant2, IconRings, IconSchool, IconSparkles } from '@tabler/icons-react';
import { type ProductKey, isProductKey, productByKey, productFromPath, productStorageKey, products, weddingPaths } from '@/app/_lib/products';
import { type FormEvent, type ReactNode, createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react';
import { Button, Group, MantineProvider, Menu, Modal, PasswordInput, Stack, Switch, Text, TextInput, createTheme } from '@mantine/core';
import { type Prices, type PricesDTO, defaultPrices, toPrices } from '@/app/_lib/prices';
import { captureReferral, clearReferral, readReferral, referralRules, withReferral } from '@/app/_lib/referral';
import { type InApp, chromeIntent, detectInApp } from '@/app/_lib/inApp';
import { type TemplateOrder, emptyOrder, toOrder } from '@/app/templates/catalog';
import { usePathname } from 'next/navigation';
import UI from './shared.module.css';
import Link from 'next/link';
export const brandName = 'Vows';
export const routes = {
  home: '/',
  templates: '/templates',
  login: '/login',
  register: '/register',
  create: '/createInvitation',
  account: '/account',
  buyCredits: '/buyCredits',
  wallet: '/wallet',
  admin: '/admin',
  invitations: '/myInvitations',
  invitationPreview: '/invitationPreview',
  pricing: '/pricing',
  weddingGuide: '/weddingGuide',
  guide: '/guide',
  terms: '/terms',
  privacy: '/privacy',
  contact: '/contact',
} as const;
const productIcons: Record<ProductKey, typeof IconRings> = { wedding: IconRings, birthday: IconCake, christmas: IconChristmasTree, lunarNewYear: IconSparkles, womensDay: IconFlower, vietnameseWomensDay: IconPlant2, valentine: IconHeart, teachersDay: IconSchool, birthdayWish: IconGift, tetLucky: IconConfetti };
const productListeners = new Set<() => void>();
let activeProduct: ProductKey | null = null;
function readActiveProduct() {
  if (activeProduct === null) {
    const initial = document.documentElement.dataset.product;
    activeProduct = isProductKey(initial) ? initial : null;
  }
  return activeProduct;
}
function setActiveProduct(key: ProductKey) {
  if (activeProduct === key) return;
  activeProduct = key;
  window.sessionStorage.setItem(productStorageKey, key);
  productListeners.forEach((listener) => listener());
}
function subscribeProduct(listener: () => void) {
  productListeners.add(listener);
  return () => {
    productListeners.delete(listener);
  };
}
export function ActiveProduct({ product }: { product: ProductKey }) {
  useEffect(() => setActiveProduct(product), [product]);
  return null;
}
export function useHeaderProduct(pathname: string) {
  const routeProduct = currentProduct(pathname);
  const remembered = useSyncExternalStore(subscribeProduct, readActiveProduct, () => null);
  useEffect(() => {
    if (routeProduct) setActiveProduct(routeProduct.key);
  }, [routeProduct]);
  return routeProduct ?? (remembered ? productByKey[remembered] : undefined);
}
export function ProductIcon({ product, size = 20 }: { product: ProductKey; size?: number }) {
  const Icon = productIcons[product];
  return <Icon size={size} stroke={1.6} aria-hidden="true" />;
}
const APIBase = '/api';
type APIErrorDetail = { field: string; code: string; message: string };
export class APIError extends Error {
  readonly status: number;
  readonly code: string;
  readonly details: APIErrorDetail[];
  constructor(status: number, code: string, message: string, details: APIErrorDetail[] = []) {
    super(message);
    this.name = 'APIError';
    this.status = status;
    this.code = code;
    this.details = details;
  }
}
type RequestOptions = {
  method?: 'GET' | 'POST' | 'PATCH' | 'PUT' | 'DELETE';
  body?: unknown;
  headers?: Record<string, string>;
  signal?: AbortSignal;
  auth?: boolean;
};
type APIResult<T> = { data: T; ETag: string | null };
let accessToken: string | null = null;
function setAccessToken(token: string | null) {
  accessToken = token;
}
let onSessionExpired: (() => void) | null = null;
function setSessionExpiredHandler(handler: (() => void) | null) {
  onSessionExpired = handler;
}
function APIURL(path: string) {
  return `${APIBase}${path}`;
}
const sessionLockName = 'vowsSession';
const sessionLockWaitMs = 10000;
const rotatedRetryDelays = [300, 800, 1600];
async function withSessionLock<T>(run: () => Promise<T>): Promise<T> {
  let started = false;
  try {
    return await navigator.locks.request(sessionLockName, { signal: AbortSignal.timeout(sessionLockWaitMs) }, () => {
      started = true;
      return run();
    });
  } catch (err) {
    if (started) throw err;
  }
  return run();
}
async function renewSession(path: string): Promise<boolean> {
  for (let attempt = 0; ; attempt++) {
    const res = await fetch(APIURL(path), { method: 'POST', credentials: 'include', keepalive: true });
    if (res.status === 200) {
      const body = (await res.json()) as { accessToken: string };
      setAccessToken(body.accessToken);
      return true;
    }
    if (res.status !== 401 || attempt >= rotatedRetryDelays.length) return false;
    const { code } = await readError(res);
    if (code !== 'refreshTokenRotated') return false;
    const delay = rotatedRetryDelays[attempt] * (0.5 + Math.random());
    await new Promise((resolve) => window.setTimeout(resolve, delay));
  }
}
let refreshing: Promise<boolean> | null = null;
function refreshSession(): Promise<boolean> {
  refreshing ??= withSessionLock(() => renewSession('/auth/refresh'))
    .catch(() => false)
    .finally(() => {
      refreshing = null;
    });
  return refreshing;
}
function restoreSession(): Promise<boolean> {
  return withSessionLock(() => renewSession('/auth/restore')).catch(() => false);
}
const fallbackMessage = 'Có Lỗi Xảy Ra, Thử Lại Sau';
async function readError(res: Response): Promise<APIError> {
  try {
    const { error } = (await res.json()) as { error?: { code?: string; message?: string; details?: APIErrorDetail[] } };
    return new APIError(res.status, error?.code ?? 'unknownError', error?.message ?? fallbackMessage, error?.details ?? []);
  } catch {
    return new APIError(res.status, 'unknownError', fallbackMessage);
  }
}
export async function request<T>(path: string, options: RequestOptions = {}, retried = false): Promise<APIResult<T>> {
  const { method = 'GET', body, headers = {}, signal, auth = true } = options;
  const finalHeaders: Record<string, string> = { ...headers };
  if (body !== undefined) finalHeaders['Content-Type'] = 'application/json';
  if (auth && accessToken) finalHeaders['Authorization'] = `Bearer ${accessToken}`;
  const res = await fetch(APIURL(path), { method, headers: finalHeaders, body: body !== undefined ? JSON.stringify(body) : undefined, credentials: 'include', signal });
  if (res.status === 401 && !retried && !path.startsWith('/auth/')) {
    const ok = await refreshSession();
    if (ok) return request<T>(path, options, true);
    onSessionExpired?.();
  }
  if (!res.ok) throw await readError(res);
  const ETag = res.headers.get('ETag');
  if (res.status === 204) return { data: undefined as T, ETag };
  return { data: (await res.json()) as T, ETag };
}
export function getErrorMessage(err: unknown): string | null {
  if (!err) return null;
  return err instanceof APIError ? err.message : fallbackMessage;
}
export function useCallAPI<TArgs extends unknown[], TData>(fn: (signal: AbortSignal, ...args: TArgs) => Promise<TData>) {
  const [data, setData] = useState<TData | null>(null);
  const [error, setError] = useState<unknown>(null);
  const [loading, setLoading] = useState(false);
  const controllerRef = useRef<AbortController | null>(null);
  const run = useCallback(
    async (...args: TArgs): Promise<TData | undefined> => {
      controllerRef.current?.abort();
      const controller = new AbortController();
      controllerRef.current = controller;
      setLoading(true);
      setError(null);
      try {
        const result = await fn(controller.signal, ...args);
        if (!controller.signal.aborted) setData(result);
        return result;
      } catch (e) {
        if (!controller.signal.aborted) setError(e);
        return undefined;
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    },
    [fn],
  );
  useEffect(() => () => controllerRef.current?.abort(), []);
  return { data, error, loading, run };
}
export type UserDTO = { ID: string; email: string; username: string; hasPassword: boolean; isAdmin: boolean; credits: number; createdAt: string };
type AuthTokenResponse = { accessToken: string; expiresIn: number; user: UserDTO };
type RegisterBody = { username: string; email: string; password: string; code: string; referralCode?: string };
type LoginBody = { account: string; password: string };
type ResetBody = { email: string; code: string; password: string };
type PasswordChangeBody = { currentPassword?: string; newPassword: string };
export const authService = {
  registerCode: (email: string) => request<void>('/auth/registerCode', { method: 'POST', body: { email }, auth: false }),
  register: (body: RegisterBody) => request<AuthTokenResponse>('/auth/register', { method: 'POST', body, auth: false }),
  passwordCode: (email: string) => request<void>('/auth/passwordCode', { method: 'POST', body: { email }, auth: false }),
  resetPassword: (body: ResetBody) => request<AuthTokenResponse>('/auth/passwordReset', { method: 'POST', body, auth: false }),
  login: (body: LoginBody) => request<AuthTokenResponse>('/auth/login', { method: 'POST', body, auth: false }),
  logout: () => withSessionLock(() => request<void>('/auth/logout', { method: 'POST', auth: false })),
  me: (signal?: AbortSignal) => request<UserDTO>('/me', { signal }),
  updateUsername: (username: string) => request<UserDTO>('/me', { method: 'PATCH', body: { username } }),
  changePassword: (body: PasswordChangeBody) =>
    request<AuthTokenResponse>('/me/password', { method: 'POST', body }).then((result) => {
      setAccessToken(result.data.accessToken);
      return result;
    }),
};
const fields = ['TextInput', 'Textarea', 'Select', 'PasswordInput', 'NumberInput', 'ColorInput', 'DateInput', 'DatePickerInput', 'TimePicker'];
const theme = createTheme({
  primaryColor: 'pink',
  fontFamily: 'var(--cdFontBody)',
  defaultRadius: 'md',
  cursorType: 'pointer',
  components: {
    ...Object.fromEntries(fields.map((name) => [name, { defaultProps: { size: 'md', radius: 'md' } }])),
    Button: Button.extend({ defaultProps: { size: 'md', color: 'pink' } }),
    Switch: Switch.extend({ defaultProps: { size: 'md', color: 'pink' } }),
    Menu: Menu.extend({ defaultProps: { radius: 'lg', shadow: 'md' } }),
    Modal: Modal.extend({ defaultProps: { centered: true, radius: 20, padding: 24, overlayProps: { backgroundOpacity: 0.4 } } }),
  },
});
function checkPassword(password: string) {
  return [
    { label: 'Ít Nhất 8 Ký Tự', ok: password.length >= 8 },
    { label: 'Có Ít Nhất 1 Chữ Cái Viết Hoa (A–Z)', ok: /[A-Z]/.test(password) },
    { label: 'Có Ít Nhất 1 Chữ Cái Thường (a–z)', ok: /[a-z]/.test(password) },
  ];
}
export function isPasswordValid(password: string): boolean {
  return checkPassword(password).every((r) => r.ok);
}
const usernamePattern = /^[a-z0-9][a-z0-9._]{1,28}[a-z0-9]$/;
export const normalizeUsername = (v: string) => v.normalize('NFC').trim().toLowerCase();
export const usernameError = (v: string) => (!v.trim() || usernamePattern.test(normalizeUsername(v)) ? null : '3–30 Ký Tự: Chữ Không Dấu, Số, Dấu Chấm Hoặc Gạch Dưới; Không Bắt Đầu/Kết Thúc Bằng Dấu');
export function PasswordRules({ password }: { password: string }) {
  if (!password) return null;
  return (
    <ul style={{ margin: 0, paddingLeft: 18, fontSize: 13, lineHeight: 1.6 }} aria-label="Yêu Cầu Mật Khẩu">
      {checkPassword(password).map((r) => (
        <li key={r.label} style={{ color: r.ok ? 'var(--cdInk)' : 'var(--cdRose)' }}>
          {r.ok ? '✓' : '✕'} {r.label}
        </li>
      ))}
    </ul>
  );
}
const codeResendSeconds = 60;
function useCodeSender(send: (email: string) => Promise<unknown>) {
  const [wait, setWait] = useState(0);
  const [sentTo, setSentTo] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    if (wait <= 0) return;
    const timer = window.setTimeout(() => setWait((w) => w - 1), 1000);
    return () => window.clearTimeout(timer);
  }, [wait]);
  const run = useCallback(
    async (email: string) => {
      const target = email.trim().toLowerCase();
      setLoading(true);
      setError(null);
      try {
        await send(target);
        setSentTo(target);
        setWait(codeResendSeconds);
      } catch (e) {
        setError(getErrorMessage(e));
      } finally {
        setLoading(false);
      }
    },
    [send],
  );
  return { wait, sentTo, error, loading, send: run };
}
type CodeSender = ReturnType<typeof useCodeSender>;
function EmailCodeFields({ email, onEmail, code, onCode, sender }: { email: string; onEmail: (v: string) => void; code: string; onCode: (v: string) => void; sender: CodeSender }) {
  const canSend = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) && sender.wait <= 0 && !sender.loading;
  const label = sender.loading ? 'Đang Gửi...' : sender.wait > 0 ? `Gửi Lại Sau ${sender.wait} Giây` : sender.sentTo ? 'Gửi Lại Mã' : 'Gửi Mã';
  return (
    <>
      <div className={UI.codeRow}>
        <TextInput classNames={textFieldClassNames} style={{ flex: 1 }} label="Email" type="email" required autoComplete="email" maxLength={320} value={email} onChange={(e) => onEmail(e.currentTarget.value)} />
        <button type="button" className={UI.codeBtn} disabled={!canSend} onClick={() => void sender.send(email)}>
          {label}
        </button>
      </div>
      {sender.sentTo && <p className={UI.note}>Đã Gửi Mã 6 Số Tới {sender.sentTo}. Mã Có Hiệu Lực 10 Phút, Nhớ Xem Cả Thư Mục Spam</p>}
      {sender.error && <p className={UI.error}>{sender.error}</p>}
      <TextInput
        classNames={textFieldClassNames}
        label="Mã Xác Nhận"
        required
        inputMode="numeric"
        autoComplete="one-time-code"
        maxLength={6}
        placeholder="6 Chữ Số"
        value={code}
        onChange={(e) => onCode(e.currentTarget.value.replace(/\D/g, '').slice(0, 6))}
      />
    </>
  );
}
const textFieldClassNames = { label: UI.mtLabel, input: UI.mtInput };
const passwordFieldClassNames = { label: UI.mtLabel, input: `${UI.mtInput} ${UI.mtPassword}` };
export type AuthMode = 'login' | 'register' | 'forgot';
type AuthUser = { ID: string; name: string; email: string; isAdmin: boolean; credits: number };
const toUser = (DTO: UserDTO): AuthUser => ({ ID: DTO.ID, email: DTO.email, name: DTO.username, isAdmin: DTO.isAdmin, credits: DTO.credits });
const OAuthErrorMessages: Record<string, string> = {
  cancelled: 'Bạn Đã Hủy Đăng Nhập Google',
  invalidState: 'Phiên Đăng Nhập Google Đã Hết Hạn, Vui Lòng Thử Lại',
  OAuthFailed: 'Không Xác Thực Được Với Google, Vui Lòng Thử Lại',
  unverifiedEmail: 'Email Google Của Bạn Chưa Được Xác Minh',
  accountConflict: 'Email Này Đã Liên Kết Với 1 Tài Khoản Google Khác',
  adminPasswordOnly: 'Tài Khoản Quản Trị Chỉ Đăng Nhập Bằng Email & Mật Khẩu',
};
function readOAuthError(): string | null {
  const code = new URLSearchParams(window.location.search).get('OAuthError');
  if (!code) return null;
  return OAuthErrorMessages[code] ?? 'Đăng Nhập Google Chưa Thành Công, Vui Lòng Thử Lại';
}
type AuthContextValue = {
  user: AuthUser | null;
  checking: boolean;
  authMode: AuthMode | null;
  OAuthError: string | null;
  openAuth: (mode?: AuthMode, onSuccess?: () => void) => void;
  switchAuth: (mode: AuthMode) => void;
  closeAuth: () => void;
  login: (body: LoginBody) => Promise<void>;
  register: (body: RegisterBody) => Promise<void>;
  resetPassword: (body: ResetBody) => Promise<void>;
  setProfile: (DTO: UserDTO) => void;
  refreshUser: () => Promise<void>;
  logout: () => Promise<void>;
};
const AuthContext = createContext<AuthContextValue | null>(null);
function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [checking, setChecking] = useState(true);
  const [authMode, setAuthMode] = useState<AuthMode | null>(null);
  const [OAuthError, setOAuthError] = useState<string | null>(null);
  const afterAuthRef = useRef<(() => void) | null>(null);
  const restoredRef = useRef(false);
  useEffect(() => {
    captureReferral();
    setOAuthError(readOAuthError());
  }, []);
  useEffect(() => {
    if (restoredRef.current) return;
    restoredRef.current = true;
    (async () => {
      try {
        const ok = await restoreSession();
        if (ok) {
          const { data } = await authService.me();
          setUser(toUser(data));
        }
      } catch {
        setAccessToken(null);
      } finally {
        setChecking(false);
      }
    })();
  }, []);
  useEffect(() => {
    setSessionExpiredHandler(() => setUser(null));
    return () => setSessionExpiredHandler(null);
  }, []);
  const openAuth = useCallback((mode: AuthMode = 'login', onSuccess?: () => void) => {
    afterAuthRef.current = onSuccess ?? null;
    setAuthMode(mode);
  }, []);
  const switchAuth = useCallback((mode: AuthMode) => {
    setOAuthError(null);
    setAuthMode(mode);
  }, []);
  const closeAuth = useCallback(() => {
    afterAuthRef.current = null;
    setOAuthError(null);
    setAuthMode(null);
  }, []);
  const finishAuth = useCallback(() => {
    const next = afterAuthRef.current;
    afterAuthRef.current = null;
    setOAuthError(null);
    setAuthMode(null);
    next?.();
  }, []);
  const signIn = useCallback(
    async (call: Promise<APIResult<AuthTokenResponse>>) => {
      const { data } = await call;
      setAccessToken(data.accessToken);
      setUser(toUser(data.user));
      finishAuth();
    },
    [finishAuth],
  );
  const login = useCallback((body: LoginBody) => signIn(authService.login(body)), [signIn]);
  const register = useCallback((body: RegisterBody) => signIn(authService.register(body).then((result) => { clearReferral(); return result; })), [signIn]);
  const resetPassword = useCallback((body: ResetBody) => signIn(authService.resetPassword(body)), [signIn]);
  const setProfile = useCallback((DTO: UserDTO) => setUser(toUser(DTO)), []);
  const refreshUser = useCallback(async () => {
    const { data } = await authService.me().catch(() => ({ data: null }));
    if (data) setUser(toUser(data));
  }, []);
  const logout = useCallback(async () => {
    await authService.logout().catch(() => undefined);
    setAccessToken(null);
    setUser(null);
  }, []);
  const value = useMemo(
    () => ({ user, checking, authMode, OAuthError, openAuth, switchAuth, closeAuth, login, register, resetPassword, setProfile, refreshUser, logout }),
    [user, checking, authMode, OAuthError, openAuth, switchAuth, closeAuth, login, register, resetPassword, setProfile, refreshUser, logout],
  );
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth Phải Được Dùng Bên Trong AuthProvider');
  return ctx;
}
function currentNextPath(): string {
  const { pathname, search } = window.location;
  if (pathname === routes.login || pathname === routes.register) return routes.home;
  return `${pathname}${search}`;
}
function InAppNotice({ inApp }: { inApp: InApp }) {
  const [copied, setCopied] = useState(false);
  const [link, setLink] = useState('');
  useEffect(() => setLink(withReferral(window.location.href)), []);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(link);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };
  return (
    <div className={UI.inApp} role="note">
      <p>
        Bạn Đang Mở Web Trong {inApp.name}. Google Có Thể Không Cho Đăng Nhập Ở Đây, Hãy Mở Bằng {inApp.isAndroid ? 'Chrome' : 'Safari'} Hoặc Dùng Email & Mật Khẩu
      </p>
      {inApp.isAndroid ? (
        <a className={UI.socialBtn} href={link ? chromeIntent(link) : undefined}>Mở Bằng Chrome</a>
      ) : (
        <>
          <button type="button" className={UI.socialBtn} onClick={() => void copy()}>{copied ? 'Đã Chép Link' : 'Sao Chép Link'}</button>
          <p>{copied ? 'Mở Safari Rồi Dán Link Vào Thanh Địa Chỉ' : 'Hoặc Bấm Nút Menu Của Ứng Dụng Rồi Chọn Mở Bằng Trình Duyệt'}</p>
        </>
      )}
    </div>
  );
}
function GoogleSignIn() {
  const [inApp, setInApp] = useState<InApp | null>(null);
  useEffect(() => setInApp(detectInApp(navigator.userAgent)), []);
  const { OAuthError } = useAuth();
  const startGoogleLogin = () => {
    const next = encodeURIComponent(currentNextPath());
    const code = readReferral();
    window.location.href = `${APIBase}/auth/google/authorize?next=${next}${code ? `&ref=${code}` : ''}`;
  };
  return (
    <>
      <div className={UI.divider}>Hoặc</div>
      {inApp && <InAppNotice inApp={inApp} />}
      {OAuthError && <p className={UI.error}>{OAuthError}</p>}
      <div className={UI.social}>
        <button type="button" className={UI.socialBtn} onClick={startGoogleLogin}>
          Tiếp Tục Với Google
        </button>
      </div>
    </>
  );
}
function LoginForm({ onSwitch, onForgot }: { onSwitch: () => void; onForgot: () => void }) {
  const { login } = useAuth();
  const submit = useCallAPI((_signal, body: LoginBody) => login(body));
  const [account, setAccount] = useState('');
  const [password, setPassword] = useState('');
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    void submit.run({ account: account.trim(), password });
  };
  return (
    <div className={UI.body}>
      <h2 className={UI.title}>Đăng Nhập</h2>
      <p className={UI.subtitle}>Chào Mừng Bạn Quay Lại</p>
      <form className={UI.form} onSubmit={onSubmit}>
        <TextInput
          classNames={textFieldClassNames}
          label="Tên Đăng Nhập Hoặc Email"
          required
          autoComplete="username"
          autoCapitalize="none"
          maxLength={320}
          value={account}
          onChange={(e) => setAccount(e.currentTarget.value)}
        />
        <PasswordInput
          classNames={passwordFieldClassNames}
          label="Mật Khẩu"
          required
          autoComplete="current-password"
          value={password}
          onChange={(e) => setPassword(e.currentTarget.value)}
        />
        <button type="button" className={`${UI.linkBtn} ${UI.forgot}`} onClick={onForgot}>Quên Mật Khẩu?</button>
        {getErrorMessage(submit.error) && <p className={UI.error}>{getErrorMessage(submit.error)}</p>}
        <button type="submit" className={`${UI.btn} ${UI.primary} ${UI.submit}`} disabled={submit.loading}>
          {submit.loading ? 'Đang Đăng Nhập...' : 'Đăng Nhập'}
        </button>
      </form>
      <GoogleSignIn />
      <p className={UI.switch}>
        Chưa Có Tài Khoản?{' '}
        <button type="button" className={UI.linkBtn} onClick={onSwitch}>Đăng Ký</button>
      </p>
    </div>
  );
}
function RegisterForm({ onSwitch }: { onSwitch: () => void }) {
  const { register, closeAuth } = useAuth();
  const submit = useCallAPI((_signal, body: RegisterBody) => register(body));
  const sender = useCodeSender(authService.registerCode);
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [code, setCode] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [referral, setReferral] = useState(readReferral);
  const [invited] = useState(() => !!referral);
  const nameError = usernameError(username);
  const mismatch = confirm.length > 0 && confirm !== password;
  const canSubmit = !!username.trim() && !nameError && !!email.trim() && code.length === 6 && isPasswordValid(password) && !mismatch && confirm.length > 0 && !submit.loading;
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!canSubmit) return;
    void submit.run({ username: normalizeUsername(username), email: email.trim(), password, code, referralCode: referral.trim() || undefined });
  };
  return (
    <div className={UI.body}>
      <h2 className={UI.title}>Đăng Ký</h2>
      {invited && <p className={UI.subtitle}>Bạn Được Mời & Giảm {referralRules.discount}% Khi Đăng Thiệp Cưới Đầu Tiên</p>}
      <form className={UI.form} onSubmit={onSubmit}>
        <TextInput
          classNames={textFieldClassNames}
          label="Tên Đăng Nhập"
          required
          autoComplete="username"
          autoCapitalize="none"
          maxLength={30}
          value={username}
          error={nameError}
          onChange={(e) => setUsername(e.currentTarget.value)}
        />
        <EmailCodeFields email={email} onEmail={setEmail} code={code} onCode={setCode} sender={sender} />
        <PasswordInput
          classNames={passwordFieldClassNames}
          label="Mật Khẩu"
          required
          maxLength={128}
          autoComplete="new-password"
          value={password}
          onChange={(e) => setPassword(e.currentTarget.value)}
        />
        <PasswordRules password={password} />
        <PasswordInput
          classNames={passwordFieldClassNames}
          label="Nhập Lại Mật Khẩu"
          required
          maxLength={128}
          autoComplete="new-password"
          value={confirm}
          onChange={(e) => setConfirm(e.currentTarget.value)}
        />
        {mismatch && <p className={UI.error}>Mật Khẩu Nhập Lại Chưa Khớp</p>}
        <TextInput classNames={textFieldClassNames} label="Mã Giới Thiệu (Nếu Có)" autoComplete="off" autoCapitalize="characters" maxLength={6} value={referral} onChange={(e) => setReferral(e.currentTarget.value.toUpperCase().replace(/[^A-Z0-9]/g, ''))} />
        {getErrorMessage(submit.error) && <p className={UI.error}>{getErrorMessage(submit.error)}</p>}
        <button type="submit" className={`${UI.btn} ${UI.primary} ${UI.submit}`} disabled={!canSubmit}>
          {submit.loading ? 'Đang Tạo Tài Khoản...' : 'Đăng Ký'}
        </button>
        <p className={UI.legal}>
          Khi Đăng Ký, Bạn Đồng Ý Với <Link href={routes.terms} onClick={closeAuth}>Điều Khoản Sử Dụng</Link> & <Link href={routes.privacy} onClick={closeAuth}>Chính Sách Bảo Mật</Link>.
        </p>
      </form>
      <GoogleSignIn />
      <p className={UI.switch}>
        Đã Có Tài Khoản?{' '}
        <button type="button" className={UI.linkBtn} onClick={onSwitch}>Đăng Nhập</button>
      </p>
    </div>
  );
}
function ForgotForm({ onBack }: { onBack: () => void }) {
  const { resetPassword } = useAuth();
  const submit = useCallAPI((_signal, body: ResetBody) => resetPassword(body));
  const sender = useCodeSender(authService.passwordCode);
  const [email, setEmail] = useState('');
  const [code, setCode] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const mismatch = confirm.length > 0 && confirm !== password;
  const canSubmit = !!email.trim() && code.length === 6 && isPasswordValid(password) && !mismatch && confirm.length > 0 && !submit.loading;
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!canSubmit) return;
    void submit.run({ email: email.trim(), code, password });
  };
  return (
    <div className={UI.body}>
      <h2 className={UI.title}>Quên Mật Khẩu</h2>
      <p className={UI.subtitle}>Nhập Email Đã Đăng Ký, Chúng Tôi Sẽ Gửi Mã Để Bạn Đặt Mật Khẩu Mới</p>
      <form className={UI.form} onSubmit={onSubmit}>
        <EmailCodeFields email={email} onEmail={setEmail} code={code} onCode={setCode} sender={sender} />
        <PasswordInput
          classNames={passwordFieldClassNames}
          label="Mật Khẩu Mới"
          required
          maxLength={128}
          autoComplete="new-password"
          value={password}
          onChange={(e) => setPassword(e.currentTarget.value)}
        />
        <PasswordRules password={password} />
        <PasswordInput
          classNames={passwordFieldClassNames}
          label="Nhập Lại Mật Khẩu Mới"
          required
          maxLength={128}
          autoComplete="new-password"
          value={confirm}
          onChange={(e) => setConfirm(e.currentTarget.value)}
        />
        {mismatch && <p className={UI.error}>Mật Khẩu Nhập Lại Chưa Khớp</p>}
        {getErrorMessage(submit.error) && <p className={UI.error}>{getErrorMessage(submit.error)}</p>}
        <button type="submit" className={`${UI.btn} ${UI.primary} ${UI.submit}`} disabled={!canSubmit}>
          {submit.loading ? 'Đang Đặt Lại...' : 'Đặt Lại Mật Khẩu'}
        </button>
      </form>
      <p className={UI.switch}>
        Nhớ Ra Rồi?{' '}
        <button type="button" className={UI.linkBtn} onClick={onBack}>Đăng Nhập</button>
      </p>
    </div>
  );
}
function AuthModal() {
  const { authMode, closeAuth, switchAuth } = useAuth();
  return (
    <Modal
      opened={authMode !== null}
      onClose={closeAuth}
      centered
      size={440}
      radius={28}
      padding={0}
      overlayProps={{ backgroundOpacity: 0.35, blur: 9 }}
      transitionProps={{ duration: 100 }}
      classNames={{ content: UI.content }}
      styles={{
        inner: { overflowY: 'hidden' },
        body: { padding: 0 },
        content: { background: 'var(--cdSurfaceSolid)', position: 'relative' },
        header: { position: 'absolute', top: 0, right: 0, zIndex: 1, background: 'transparent', padding: '16px 16px 0', minHeight: 0 },
      }}
    >
      {authMode === 'register' ? (
        <RegisterForm onSwitch={() => switchAuth('login')} />
      ) : authMode === 'forgot' ? (
        <ForgotForm onBack={() => switchAuth('login')} />
      ) : (
        <LoginForm onSwitch={() => switchAuth('register')} onForgot={() => switchAuth('forgot')} />
      )}
    </Modal>
  );
}
const gatePoints = ['Bấm Lưu Sau Mỗi Phần Bạn Chỉnh', 'Xem Thử Thiệp Trước Khi Đăng', 'Gửi Cho Khách Mời Bằng Đường Dẫn Hoặc Mã QR'];
export function RequireAuth({ children }: { children: ReactNode }) {
  const { user, checking, openAuth } = useAuth();
  if (checking) return null;
  if (!user) {
    return (
      <section className={`${UI.wrap} ${UI.gate}`}>
        <div className={UI.gateText}>
          <p className={UI.gateEyebrow}>
            <span className={UI.gateRule} aria-hidden="true" />
            Khu Vực Riêng Của Bạn
          </p>
          <h1 className={UI.gateTitle}>
            Cánh Cổng Này Dành Cho <em>Bạn</em>
          </h1>
          <p className={UI.gateLead}>Đăng Nhập Để Tạo, Xem Thử & Đăng Những Tấm Thiệp Của Bạn</p>
          <ul className={UI.gatePoints}>
            {gatePoints.map((point, i) => (
              <li key={point}>
                <span className={UI.gateNum}>{String(i + 1).padStart(2, '0')}</span>
                {point}
              </li>
            ))}
          </ul>
          <div className={UI.gateActions}>
            <button type="button" className={`${UI.btn} ${UI.primary}`} onClick={() => openAuth('login')}>
              Đăng Nhập
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </button>
            <button type="button" className={`${UI.linkU} ${UI.gateLink}`} onClick={() => openAuth('register')}>
              Chưa Có Tài Khoản? Tạo Tài Khoản Mới
            </button>
          </div>
        </div>
        <div className={UI.gateMedia} aria-hidden="true">
          <img className={UI.gateArch} src="/media/heroRoseEnd.jpg" alt="" />
          <img className={UI.gateArchSmall} src="/media/heroRoseStart.jpg" alt="" />
        </div>
      </section>
    );
  }
  return <>{children}</>;
}
function RingsMark({ className }: { className?: string }) {
  return (
    <svg className={className} width="34" height="22" viewBox="0 0 34 22" fill="none" aria-hidden="true">
      <circle cx="12" cy="11" r="8.5" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="22" cy="11" r="8.5" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}
export function BrandLogo({ tone = 'ink' }: { tone?: 'ink' | 'rose' }) {
  return (
    <span className={`${UI.brand} ${tone === 'rose' ? UI.rose : ''}`}>
      <RingsMark className={UI.mark} />
      <span className={UI.name}>{brandName}</span>
    </span>
  );
}
export function BrandSplash() {
  return (
    <div className={UI.splash} role="status" aria-label="Đang Mở Thiệp">
      <BrandLogo />
    </div>
  );
}
function currentProduct(pathname: string) {
  return productFromPath(pathname) ?? (weddingPaths.includes(pathname) ? products[0] : undefined);
}
function ErrorPage({ code, title, description, actions }: { code: string; title: string; description: string; actions: ReactNode }) {
  return (
    <section className={UI.errWrap}>
      <div className={UI.card}>
        <p className={UI.code}>{code}</p>
        <h1 className={UI.errTitle}>{title}</h1>
        <p className={UI.desc}>{description}</p>
        <div className={UI.errActions}>{actions}</div>
      </div>
    </section>
  );
}
export function NotFoundPage() {
  return (
    <ErrorPage
      code="404"
      title="Không Tìm Thấy Trang"
      description="Đường Dẫn Bạn Mở Có Thể Đã Sai Hoặc Thiệp Này Chưa Được Đăng. Bạn Quay Về Trang Chủ Nhé"
      actions={
        <Link href={routes.home} className={`${UI.btn} ${UI.primary}`}>
          Về Trang Chủ
        </Link>
      }
    />
  );
}
export function ServerErrorPage() {
  return (
    <ErrorPage
      code="500"
      title="Đã Có Lỗi Xảy Ra"
      description="Trang Gặp Sự Cố Ngoài Dự Kiến. Bạn Thử Tải Lại Trang; Nếu Vẫn Lỗi, Hãy Quay Lại Sau Ít Phút"
      actions={
        <>
          <button type="button" className={`${UI.btn} ${UI.primary}`} onClick={() => window.location.reload()}>
            Tải Lại Trang
          </button>
          <Link href={routes.home} className={UI.linkU}>
            Về Trang Chủ
          </Link>
        </>
      }
    />
  );
}
export type ConfirmOptions = { title: string; message: ReactNode; confirmLabel: string; cancelLabel?: string; color?: string; notice?: boolean };
const ConfirmContext = createContext<(options: ConfirmOptions) => Promise<boolean>>(() => Promise.resolve(false));
export const useConfirm = () => useContext(ConfirmContext);
function ConfirmProvider({ children }: { children: ReactNode }) {
  const [pending, setPending] = useState<ConfirmOptions | null>(null);
  const [opened, setOpened] = useState(false);
  const resolver = useRef<((ok: boolean) => void) | null>(null);
  const confirm = useCallback(
    (options: ConfirmOptions) =>
      new Promise<boolean>((resolve) => {
        resolver.current?.(false);
        resolver.current = resolve;
        setPending(options);
        setOpened(true);
      }),
    [],
  );
  const close = (ok: boolean) => {
    resolver.current?.(ok);
    resolver.current = null;
    setOpened(false);
  };
  return (
    <ConfirmContext value={confirm}>
      {children}
      <Modal opened={opened} onClose={() => close(false)} onExitTransitionEnd={() => !resolver.current && setPending(null)} title={pending?.title} zIndex={500} closeOnClickOutside={!pending?.notice}>
        <Stack gap={24}>
          <Stack gap={12}>{typeof pending?.message === 'string' ? pending.message.split('\n\n').map((part) => <p key={part}>{part}</p>) : pending?.message}</Stack>
          <Group justify="flex-end" gap={12}>
            {!pending?.notice && (
              <Button variant="default" onClick={() => close(false)}>
                {pending?.cancelLabel ?? 'Hủy'}
              </Button>
            )}
            <Button color={pending?.color ?? 'pink'} onClick={() => close(true)}>
              {pending?.confirmLabel}
            </Button>
          </Group>
        </Stack>
      </Modal>
    </ConfirmContext>
  );
}
export const isIOS = () => /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
function useSteadyZoom() {
  useEffect(() => {
    if (isIOS()) document.querySelector('meta[name="viewport"]')?.setAttribute('content', 'width=device-width, initial-scale=1, maximum-scale=1');
  }, []);
}
export function Providers({ children }: { children: ReactNode }) {
  useSteadyZoom();
  return (
    <MantineProvider theme={theme} defaultColorScheme="light">
      <ConfirmProvider>
        <AuthProvider>
          <AuthModal />
          <VisitCounter />
          {children}
        </AuthProvider>
      </ConfirmProvider>
    </MantineProvider>
  );
}
function liveValue<DTO, T>(path: string, read: (DTO: DTO) => T, initial: T) {
  let value = initial;
  let loading: Promise<T> | null = null;
  const load = () =>
    (loading ??= request<DTO>(path, { auth: false })
      .then((r) => (value = read(r.data)))
      .catch(() => {
        loading = null;
        return value;
      }));
  return {
    current: () => value,
    load,
    refresh: () => (loading = request<DTO>(`${path}?fresh=${Date.now()}`, { auth: false }).then((r) => (value = read(r.data))).catch(() => value)),
  };
}
const livePrices = liveValue<PricesDTO, Prices>('/prices', toPrices, defaultPrices);
const liveOrder = liveValue<Partial<TemplateOrder>, TemplateOrder>('/templates/featured', toOrder, emptyOrder);
function useLive<T>(source: { current: () => T; load: () => Promise<T>; refresh: () => Promise<T> }) {
  const [value, setValue] = useState(source.current);
  useEffect(() => {
    let alive = true;
    void source.load().then((next) => {
      if (alive) setValue(next);
    });
    return () => {
      alive = false;
    };
  }, [source]);
  const refresh = useCallback(() => source.refresh().then(setValue), [source]);
  return { value, refresh };
}
export const usePrices = () => useLive(livePrices);
export const useTemplateOrder = () => useLive(liveOrder).value;
const uncounted = /^\/(admin|invitation|invitationPreview)(\/|$)/;
export function VisitCounter() {
  const pathname = usePathname();
  useEffect(() => {
    if (uncounted.test(pathname)) return;
    void fetch('/api/public/visit', { method: 'POST', keepalive: true }).catch(() => undefined);
  }, [pathname]);
  return null;
}