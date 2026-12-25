'use client';
import { type CSSProperties, type FormEvent, type ReactNode, useEffect, useId, useRef, useState } from 'react';
import { usePaint } from '../party/kit';
import { type Words } from '../journey/hooks';
import { useLuck } from './luck';
export const art = (name: string) => `/templates/luckyGoat/${name}.webp`;
const coinFrames = 8;
const between = (low: number, high: number) => low + Math.random() * (high - low);
const Pic = ({ name, className }: { name: string; className: string }) => <img src={art(name)} alt="" className={className} draggable={false} />;
const Decor = () => (
  <div className="lg-decor" aria-hidden="true">
    <span className="lg-frame" />
    <Pic name="peach" className="lg-branch lg-peach" />
    <Pic name="apricot" className="lg-branch lg-apricot" />
    <Pic name="lantern" className="lg-lantern lg-left" />
    <Pic name="lantern" className="lg-lantern lg-right" />
    <Pic name="cloud" className="lg-cloud lg-cloudLeft" />
    <Pic name="cloud" className="lg-cloud lg-cloudRight" />
    <Pic name="wave" className="lg-wave" />
  </div>
);
// Phông nền đứng yên suốt hành trình, chỉ nội dung thay nhau nên chuyển màn không bị chớp
export const Backdrop = () => (
  <>
    <Decor />
    <Petals />
  </>
);
// Bảng sửa xếp năm màn nối nhau nên mỗi màn tự mang phông nền của mình
export function Scene({ name, w, children, ...rest }: { name: string; w: Words; children: ReactNode; [data: `data-${string}`]: string | number | boolean | undefined }) {
  return (
    <div className={`pt-screen lg-screen lg-${name}`} {...rest}>
      {w.edit && <Decor />}
      {children}
    </div>
  );
}
// Chữ hiện dần từng từ
export function Reveal({ w, name, from = 0 }: { w: Words; name: string; from?: number }) {
  if (w.edit) return w.say(name);
  return w
    .t(name)
    .split(/(\s+)/)
    .map((word, i) =>
      word.trim() ? (
        <span key={i} className="lg-word" style={{ '--d': `${(from + i * 0.07).toFixed(2)}s` } as CSSProperties}>
          {word}
        </span>
      ) : (
        word
      ),
    );
}
// Xu vàng xoay và lơ lửng quanh chú dê
export const Coins = ({ count = 6 }: { count?: number }) => (
  <span className="lg-coins" aria-hidden="true">
    {Array.from({ length: count }, (_, i) => (
      <i key={i} style={{ '--i': i, '--x': `${[2, 88, -6, 95, 12, 80][i % 6]}%`, '--y': `${[20, 12, 52, 48, 84, 82][i % 6]}%`, '--s': `${[34, 28, 24, 36, 28, 24][i % 6]}px` } as CSSProperties}>
        <span />
      </i>
    ))}
  </span>
);
function Petals() {
  return (
    <div className="lg-petals" aria-hidden="true">
      {Array.from({ length: 14 }, (_, i) => (
        <i key={i} style={{ '--i': i, '--x': `${(i * 37 + 9) % 100}%`, '--s': `${11 + ((i * 7) % 10)}px`, '--d': `${9 + ((i * 5) % 7)}s` } as CSSProperties}>
          <Pic name={i % 3 ? 'petalPeach' : 'petalApricot'} className="lg-petal" />
        </i>
      ))}
    </div>
  );
}
// Chạm vào thì dê nhắm mắt cười, tung hai tay nhảy lên; poked đổi để chạy lại cú nhảy
export function Goat({ pose = 'greet', poked = 0, happy }: { pose?: 'greet' | 'give'; poked?: number; happy?: boolean }) {
  return (
    <span className="lg-goat" data-happy={happy || undefined}>
      <span className="lg-goatBody">
        <span key={poked} className="lg-layer lg-jump" data-poked={poked || undefined}>
          <Pic name={pose} className="lg-layer lg-pose" />
          <Pic name="cheer" className="lg-layer lg-cheerPose" />
          <span className="lg-layer lg-head">
            <Pic name="earL" className="lg-layer lg-earL" />
            <Pic name="earR" className="lg-layer lg-earR" />
            <Pic name="head" className="lg-layer" />
            <Pic name="headShut" className="lg-layer lg-shut" />
          </span>
          <Pic name="bell" className="lg-layer lg-bell" />
        </span>
      </span>
      <span className="lg-ground" />
    </span>
  );
}
// Phong bao bốn lớp: lưng, tờ quà, mặt trước, nắp lật
export function Envelope({ open, shaking, energy = 0, children }: { open?: boolean; shaking?: boolean; energy?: number; children?: ReactNode }) {
  return (
    <span className="lg-env" data-open={open || undefined} data-shaking={shaking || undefined} style={{ '--energy': energy } as CSSProperties}>
      <span className="lg-env3d">
        <Pic name="back" className="lg-layer" />
        <span className="lg-glow" />
        {children && <span className="lg-slip">{children}</span>}
        <Pic name="front" className="lg-layer lg-front" />
        <span className="lg-layer lg-flap">
          <Pic name="flap" className="lg-layer lg-flapOut" />
          <Pic name="flapInside" className="lg-layer lg-flapIn" />
        </span>
      </span>
      <span className="lg-shade" />
    </span>
  );
}
type Sprites = Record<'coin' | 'ingot' | 'bag' | 'peach' | 'apricot', HTMLImageElement>;
function loadSprites(win: Window & typeof globalThis): Sprites {
  const load = (name: string) => Object.assign(new win.Image(), { src: art(name) });
  return { coin: load('coin'), ingot: load('ingot'), bag: load('bag'), peach: load('petalPeach'), apricot: load('petalApricot') };
}
function drawSprite(pen: CanvasRenderingContext2D, sprites: Sprites, kind: keyof Sprites, x: number, y: number, size: number, angle: number, turn = 0) {
  const image = sprites[kind];
  if (!image.complete || !image.naturalWidth) return;
  pen.save();
  pen.translate(x, y);
  pen.rotate(angle);
  if (kind === 'coin') {
    const side = image.naturalHeight;
    const frame = Math.floor(((turn % 1) + 1) * coinFrames) % coinFrames;
    pen.drawImage(image, frame * side, 0, side, side, -size / 2, -size / 2, size, size);
  } else {
    const height = (size * image.naturalHeight) / image.naturalWidth;
    pen.drawImage(image, -size / 2, -height / 2, size, height);
  }
  pen.restore();
}
export type ShowerPlan = { burst: Partial<Record<keyof Sprites, number>>; rain?: Partial<Record<keyof Sprites, number>>; seconds?: number; origin?: [number, number]; power?: number };
type Bit = { kind: keyof Sprites; x: number; y: number; vx: number; vy: number; size: number; angle: number; spin: number; turn: number; wait: number };
const sizes: Record<keyof Sprites, [number, number]> = { coin: [22, 40], ingot: [38, 58], bag: [36, 52], peach: [12, 20], apricot: [12, 20] };
// Xu, thỏi vàng & túi lộc bung từ miệng phong bao rồi rơi theo trọng lực
export function Shower({ burst, rain = {}, seconds = 2, origin = [0.5, 0.5], power = 1 }: ShowerPlan) {
  const ref = usePaint((pen, win) => {
    const sprites = loadSprites(win);
    let bits: Bit[] | null = null;
    const make = (kind: keyof Sprites, falling: boolean, w: number, h: number): Bit => {
      const [low, high] = sizes[kind];
      const petal = kind === 'peach' || kind === 'apricot';
      const angle = between(-Math.PI * 0.86, -Math.PI * 0.14);
      const speed = between(0.55, 1.25) * power * Math.min(900, h);
      return {
        kind,
        x: falling ? between(0, w) : w * origin[0] + between(-24, 24),
        y: falling ? -40 : h * origin[1],
        vx: falling ? between(-20, 20) : Math.cos(angle) * speed * 0.62,
        vy: falling ? between(80, 220) : Math.sin(angle) * speed,
        size: between(low, high),
        angle: between(0, 6),
        spin: between(-3, 3) * (petal ? 0.6 : 1),
        turn: between(0.6, 1.8),
        wait: falling ? between(0.2, seconds) : between(0, 0.35),
      };
    };
    return ({ w, h, t, dt }) => {
      bits ??= [
        ...Object.entries(burst).flatMap(([kind, count]) => Array.from({ length: count }, () => make(kind as keyof Sprites, false, w, h))),
        ...Object.entries(rain).flatMap(([kind, count]) => Array.from({ length: count }, () => make(kind as keyof Sprites, true, w, h))),
      ];
      pen.clearRect(0, 0, w, h);
      bits = bits.filter((bit) => bit.y < h + 60);
      for (const bit of bits) {
        if (t < bit.wait) continue;
        const petal = bit.kind === 'peach' || bit.kind === 'apricot';
        bit.vy += (petal ? 160 : 980) * dt;
        if (petal) bit.vy = Math.min(bit.vy, 120);
        bit.vx *= Math.exp(-dt * 0.7);
        bit.x += bit.vx * dt;
        bit.y += bit.vy * dt;
        bit.angle += bit.spin * dt;
        drawSprite(pen, sprites, bit.kind, bit.x, bit.y, bit.size, bit.kind === 'coin' ? bit.angle * 0.3 : bit.angle, bit.turn * t);
      }
    };
  });
  return <canvas ref={ref} className="lg-shower" aria-hidden="true" />;
}
// Khách mở link chung thì nhập mã riêng do người gửi trao
export function CodeGate() {
  const { checking, error, enter } = useLuck();
  const [code, setCode] = useState('');
  const ID = useId();
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (code.trim()) void enter(code);
  };
  return (
    <form className="lg-panel lg-gate pt-up" onSubmit={submit}>
      <label htmlFor={ID} className="lg-panelTitle">
        Nhập mã lì xì của bạn
      </label>
      <p className="lg-note">Mỗi người có một mã riêng gồm 8 ký tự, nằm trong tin nhắn của người gửi thiệp.</p>
      <input id={ID} className="lg-code" value={code} maxLength={12} autoComplete="off" autoCapitalize="characters" spellCheck={false} placeholder="VD: K7M2QX9A" onChange={(e) => setCode(e.currentTarget.value.toUpperCase())} />
      {error && (
        <p className="lg-error" role="alert">
          {error}
        </p>
      )}
      <button type="submit" className="jn-button lg-button" disabled={checking || !code.trim()} data-busy={checking || undefined}>
        {checking ? 'Đang kiểm tra...' : 'Nhận lượt lì xì'}
      </button>
    </form>
  );
}
type MotionEvents = { requestPermission?: () => Promise<'granted' | 'denied'> };
// Cảm biến lắc: iPhone cần xin phép trong lúc khách chạm, Android nghe được ngay, máy tính không có thì dùng nút
export function useShake(enabled: boolean, onJolt: () => void) {
  const anchor = useRef<HTMLDivElement>(null);
  const latest = useRef(onJolt);
  latest.current = onJolt;
  const [access, setAccess] = useState<'unknown' | 'ask' | 'on' | 'denied'>('unknown');
  const motionOf = () => (anchor.current?.ownerDocument.defaultView as (Window & { DeviceMotionEvent?: MotionEvents }) | null)?.DeviceMotionEvent;
  useEffect(() => {
    const motion = motionOf();
    const touch = (anchor.current?.ownerDocument.defaultView?.navigator.maxTouchPoints ?? 0) > 0;
    setAccess(!motion || !touch ? 'denied' : motion.requestPermission ? 'ask' : 'on');
  }, []);
  useEffect(() => {
    const win = anchor.current?.ownerDocument.defaultView;
    if (!win || !enabled || access === 'unknown' || access === 'denied') return;
    // Trừ phần trọng lực đổi chậm, chỉ còn lại cú giật của tay
    let rest: [number, number, number] | null = null;
    let quiet = 0;
    const hear = (e: DeviceMotionEvent) => {
      const force = e.accelerationIncludingGravity;
      if (force?.x == null || force.y == null || force.z == null) return;
      const now: [number, number, number] = [force.x, force.y, force.z];
      setAccess('on');
      const base = rest ?? now;
      const change = Math.hypot(now[0] - base[0], now[1] - base[1], now[2] - base[2]);
      rest = [0, 1, 2].map((i) => base[i] * 0.9 + now[i] * 0.1) as [number, number, number];
      if (change < 11 || e.timeStamp - quiet < 160) return;
      quiet = e.timeStamp;
      latest.current();
    };
    win.addEventListener('devicemotion', hear);
    return () => win.removeEventListener('devicemotion', hear);
  }, [enabled, access]);
  const allow = async () => {
    try {
      setAccess((await motionOf()?.requestPermission?.()) === 'granted' ? 'on' : 'denied');
    } catch {
      setAccess('denied');
    }
  };
  return { anchor, access, allow };
}
