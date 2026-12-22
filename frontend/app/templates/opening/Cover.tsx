import { type CSSProperties, type KeyboardEvent, type MouseEvent, useEffect, useRef } from 'react';
import { useAutoFit } from './fit';
import { Glyph, HEART_PATH } from './Glyph';
import { Whip } from './Whip';
import type { Ambient, Burst } from './particles';
import { GREETING, OPEN_LABEL, alpha, darken } from './text';
import type { CoverImage, OpeningConfig } from './types';
import type { Phase } from './useOpening';
// Màn bìa: JSX tương đương EnvelopeCover của ChungDoi (cùng cấu trúc, cùng giá trị). Chỉ thuần trình bày: state/timer nằm ở useOpening.
export type CoverProps = {
  config: OpeningConfig;
  phase: Phase;
  groom: string;
  bride: string;
  date: string;
  ambient: Ambient[];
  burst: Burst[];
  still?: boolean;
  autoFocus?: boolean;
  onOpen: () => void;
};
const css = (v: Record<string, string | number | undefined>) => v as CSSProperties;
function CardImage({ img, still }: { img: CoverImage; still?: boolean }) {
  if (img.sway) return <Whip src={img.src} className={img.className} innerClassName={img.innerClassName} sway={img.sway} still={still} />;
  if (img.float)
    return (
      <span aria-hidden="true" className="cdo-float" style={{ animation: still ? 'none' : `cdo-float ${img.float}s ease-in-out infinite`, animationDelay: `${img.floatDelay ?? 0}s` }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={img.src} alt="" aria-hidden="true" className={`cdo-img ${img.className}`} />
      </span>
    );
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={img.src} alt="" aria-hidden="true" className={`cdo-img ${img.className}`} />;
}
// Phông Handjet vẽ nét mảnh: bản gốc thêm viền 0,5px (module 37420) cho tên không tô viền.
const FIRST = (s: string) => (s.split(',')[0] ?? '').trim().replace(/^["']|["']$/g, '');
const quirk = (fam: string): CSSProperties => (FIRST(fam) === 'Handjet' ? { textRendering: 'geometricPrecision', WebkitTextStroke: '0.5px currentColor' } : {});
export function Cover({ config, phase, groom, bride, date, ambient, burst, still, autoFocus = true, onOpen }: CoverProps) {
  const t = config.theme;
  const f = config.fonts;
  const seal = config.seal;
  const busy = phase === 'opening' || phase === 'away';
  const btn = useRef<HTMLAnchorElement>(null);
  useEffect(() => {
    if (autoFocus) btn.current?.focus({ preventScroll: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const click = (e: MouseEvent) => {
    e.preventDefault();
    onOpen();
  };
  const key = (e: KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ' || e.key === 'Spacebar') {
      e.preventDefault();
      onOpen();
    }
  };
  const below = config.images.filter((i) => !i.above);
  const above = config.images.filter((i) => i.above);
  const fly = config.images.filter((i) => i.fly);
  const rule = t.dividerColor ?? t.accent;
  const sealImg = seal.kind === 'image';
  const sealAnim = phase === 'idle' ? 'cdo-seal-pulse 2s ease-in-out infinite' : busy ? 'cdo-seal-break 0.5s cubic-bezier(0.4, 0, 0.2, 1) forwards' : undefined;
  // Tự co tên (7 mẫu): cả hai tên dùng cỡ nhỏ hơn trong hai kết quả đo (như bản gốc).
  const gRef = useRef<HTMLSpanElement>(null);
  const bRef = useRef<HTMLSpanElement>(null);
  const fitG = useAutoFit(groom, gRef, f.couple, !!t.nameAutoFit);
  const fitB = useAutoFit(bride, bRef, f.couple, !!t.nameAutoFit);
  const fit = t.nameAutoFit ? Math.min(fitG, fitB) : undefined;
  const nameStyle = (fam: string): CSSProperties => ({
    fontFamily: fam,
    ...(t.nameFill ? { color: t.nameFill.fill, WebkitTextStroke: `${t.nameFill.strokeWidth ?? '2px'} ${t.nameFill.stroke ?? 'transparent'}`, paintOrder: 'stroke fill' } : quirk(fam)),
    ...(fit ? { fontSize: `${fit}px` } : {}),
  });
  const nameClass = t.nameFill && !fit ? 'cdo-name cdo-big' : 'cdo-name';
  return (
    <div
      className={`cdo-root${phase === 'idle' ? ' cdo-idle' : ''}`}
      style={t.baseColor ? { background: t.background, backgroundColor: t.baseColor } : { background: t.background }}
      data-cdo={phase}
      role="dialog"
      aria-modal="true"
      aria-label="Thiệp mời"
    >
      {t.glass && <div className="cdo-glass" style={{ backdropFilter: t.glass.blur, WebkitBackdropFilter: t.glass.blur, background: t.glass.tint }} />}
      {ambient.length > 0 && (
        <div className="cdo-ambient" aria-hidden="true">
          {ambient.map((p) => (
            <div
              key={p.id}
              className="cdo-p"
              style={css({
                left: `${p.x}%`,
                top: p.type === 'happiness' ? 'auto' : '-30px',
                bottom: p.type === 'happiness' ? '-30px' : 'auto',
                color: p.color,
                fontSize: `${p.size}px`,
                '--sway': `${p.sway}px`,
                animation: still ? 'none' : `${p.type === 'happiness' ? 'cdo-rise' : 'cdo-fall'} ${p.duration}s ease-in-out ${p.delay}s infinite`,
              })}
            >
              <Glyph type={p.type} confetti={p.confetti} />
            </div>
          ))}
        </div>
      )}
      {burst.length > 0 && (
        <div className="cdo-burst" aria-hidden="true">
          {burst.map((p) => (
            <div
              key={p.id}
              className="cdo-bp"
              style={css({
                color: p.color,
                fontSize: `${p.size}px`,
                textShadow: `0 0 10px ${p.color}`,
                '--dx': `${(p.x - 50) * 5}px`,
                '--dy': `${(p.y - 50) * 5}px`,
                '--rot-start': `${p.rotStart}deg`,
                '--rot-end': `${p.rotEnd}deg`,
                animation: `cdo-burst 1.4s cubic-bezier(0.25, 0.46, 0.45, 0.94) ${p.delay}s forwards`,
              })}
            >
              <Glyph type={p.type} confetti={p.confetti} />
            </div>
          ))}
        </div>
      )}
      <div className="cdo-away" style={{ animation: phase === 'away' ? 'cdo-away 0.8s ease-in forwards' : undefined }}>
        <div className="cdo-frame">
          <div
            className="cdo-seal"
            style={css({
              top: '50px',
              width: sealImg ? '64px' : '56px',
              height: sealImg ? '64px' : '56px',
              transform: 'translate(-50%, -50%)',
              background: sealImg ? 'transparent' : `radial-gradient(circle at 30% 30%, ${t.buttonBg}, ${darken(t.buttonBg)})`,
              '--shadow-color': alpha(t.buttonBg, 0.5),
              boxShadow: sealImg ? 'none' : `0 4px 20px ${alpha(t.buttonBg, 0.5)}, inset 0 2px 4px rgba(255,255,255,0.3)`,
              zIndex: 30,
              animation: sealAnim,
            })}
          >
            {seal.kind === 'image' ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={seal.src} alt="" className={seal.className || 'cdo:w-9 cdo:h-9 cdo:object-contain'} style={{ transformOrigin: 'center', animation: busy ? 'cdo-seal-bloom 0.36s ease-out forwards' : undefined }} />
            ) : seal.kind === 'heart' ? (
              <svg className="cdo-seal-heart" aria-hidden="true" viewBox="0 0 24 24" style={{ fill: t.buttonText }}>
                <path d={HEART_PATH} />
              </svg>
            ) : (
              <div
                className="cdo-seal-mask"
                style={{
                  backgroundColor: t.buttonText,
                  opacity: 0.9,
                  WebkitMaskImage: "url('/templates/assets/opening/songlong-red/chinese_happiness.webp')",
                  WebkitMaskSize: 'contain',
                  WebkitMaskRepeat: 'no-repeat',
                  WebkitMaskPosition: 'center',
                  maskImage: "url('/templates/assets/opening/songlong-red/chinese_happiness.webp')",
                  maskSize: 'contain',
                  maskRepeat: 'no-repeat',
                  maskPosition: 'center',
                }}
              />
            )}
          </div>
          {busy && <div className="cdo-ring" style={{ top: '50px', width: '56px', height: '56px', transform: 'translate(-50%, -50%)', border: `3px solid ${t.buttonBg}`, zIndex: 29, animation: 'cdo-seal-ring 0.6s ease-out forwards' }} />}
          <div className="cdo-shadow" style={{ boxShadow: `0 25px 60px -12px rgba(0, 0, 0, 0.45), 0 8px 24px rgba(0, 0, 0, 0.2), 0 0 40px ${alpha(t.accent, 0.15)}` }}>
            <div
              className="cdo-cardbg"
              style={{ background: t.cardBg, backgroundBlendMode: t.cardBlend, backdropFilter: t.cardBackdrop, WebkitBackdropFilter: t.cardBackdrop, border: `1px solid ${alpha(t.accent, 0.15)}`, clipPath: 'inset(0 round 8px)' }}
            >
              {below.map((img, i) => (
                <CardImage key={i} img={img} still={still} />
              ))}
              {busy && <div className="cdo-glow" style={{ background: `radial-gradient(ellipse at center top, ${alpha(t.accent, 0.2)} 0%, transparent 70%)` }} />}
            </div>
            {above.map((img, i) => (
              <CardImage key={`a${i}`} img={img} still={still} />
            ))}
            <div className="cdo-body">
              <h1 className={`cdo-names${t.nameFill ? '' : ' cdo-plain'}`} style={{ color: t.nameFill ? undefined : t.textPrimary, fontFamily: t.nameFill ? undefined : f.couple }}>
                {groom && (
                  <span ref={gRef} className={nameClass} style={nameStyle(f.couple)}>
                    {groom}
                  </span>
                )}
                {groom && bride && (
                  <span className="cdo-amp" style={{ color: t.nameFill ? t.textPrimary : undefined, fontFamily: f.ampersand, ...(t.nameFill ? {} : quirk(f.ampersand)) }}>
                    &amp;
                  </span>
                )}
                {bride && (
                  <span ref={bRef} className={nameClass} style={nameStyle(f.couple)}>
                    {bride}
                  </span>
                )}
              </h1>
              <div className="cdo-rule-row">
                <div className="cdo-rule" style={{ background: `linear-gradient(to right, transparent, ${rule})` }} />
                <span className="cdo-orn" style={{ color: rule, opacity: 0.7 }}>
                  ❦
                </span>
                <div className="cdo-rule" style={{ background: `linear-gradient(to left, transparent, ${rule})` }} />
              </div>
              {date ? (
                <div className="cdo-date" style={{ color: t.textSecondary, fontFamily: f.accent }}>
                  <span dir="auto">{date}</span>
                </div>
              ) : (
                <div className="cdo-nodate" />
              )}
              <div className={`cdo-msg${t.contentMaxWidth ? ` ${t.contentMaxWidth}` : ''}`}>
                <p className="cdo-greet" style={{ color: t.textSecondary, fontFamily: f.accent }}>
                  <span dir="auto">{GREETING}</span>
                </p>
              </div>
              <a
                ref={btn}
                role="button"
                tabIndex={0}
                aria-busy={phase !== 'idle'}
                onClick={click}
                onKeyDown={key}
                className="cdo-btn"
                style={{ backgroundColor: t.buttonBg, color: t.buttonText, boxShadow: `0 4px 14px ${alpha(t.buttonBg, 0.35)}`, fontFamily: f.accent, WebkitTouchCallout: 'none', WebkitUserSelect: 'none', userSelect: 'none' }}
              >
                <span dir="auto">{OPEN_LABEL}</span>
                <div className="cdo-shine" style={{ background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent)', animation: still ? 'none' : 'cdo-shine 3s ease-in-out infinite' }} />
              </a>
            </div>
          </div>
          {busy &&
            fly.map((img, i) =>
              img.sway ? (
                <span key={`f${i}`} aria-hidden="true" className={`cdo-img ${img.className}`} style={{ display: 'block', animation: 'cdo-fly 1.2s ease-in forwards' }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={img.src} alt="" aria-hidden="true" className={img.innerClassName ?? 'cdo:w-full cdo:h-auto'} />
                </span>
              ) : (
                // eslint-disable-next-line @next/next/no-img-element
                <img key={`f${i}`} src={img.src} alt="" aria-hidden="true" className={`cdo-img ${img.className}`} style={{ animation: 'cdo-fly 1.2s ease-in forwards' }} />
              ),
            )}
        </div>
      </div>
    </div>
  );
}
