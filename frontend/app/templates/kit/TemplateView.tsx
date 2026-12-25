'use client';
import { type CardModule, cardDesigns } from '../cards/Registry';
import { designs, type DesignModule } from '../designs/Registry';
import { loadSheet, retheme } from '../cards/theme';
import { type TemplateData, useX } from './Fill';
import { TemplateFrame } from './TemplateFrame';
import { MotionLayer } from './Motion';
import { OpeningLayer } from '../opening/OpeningLayer';
import { hasOpening, openings } from '../opening/Registry';
import type { OpeningConfig } from '../opening/types';
import type { CardData, CardModuleInfo } from '../cards/kit';
import { useEffect, useState } from 'react';
type Loaded = { key: string; kind: 'wedding'; mod: DesignModule } | { key: string; kind: 'card'; mod: CardModule };
type DesignTexts = { texts: Record<string, string>; labels: Record<string, string>; linked: string[]; modules: CardModuleInfo[]; lock: boolean };
function Render({ mod, data, motion, opening }: { mod: DesignModule; data: TemplateData | null; motion: boolean; opening: OpeningConfig | null }) {
  const x = useX(data, mod.meta);
  const Design = mod.default;
  return (
    <>
      <Design x={x} />
      {/* Mẫu đã có Opening Engine (bìa ChungDoi nguyên bản) thì bỏ `intro` cũ (SealIntro, bản gần đúng viết tay) để không bị hai màn bìa; `reveal` giữ nguyên. Mã cũ không bị xoá: bỏ mẫu khỏi opening/Registry.ts là quay lại intro cũ. */}
      {motion && mod.motion && !data?.edit && <MotionLayer motion={opening ? { ...mod.motion, intro: undefined } : mod.motion} data={data} />}
      {motion && opening && !data?.edit && <OpeningLayer config={opening} data={data} />}
    </>
  );
}
const owns = (record: object, key: string) => Object.prototype.hasOwnProperty.call(record, key);
const isCardDesign = (key: string) => owns(cardDesigns, key);
export const hasDesign = (key: string) => owns(designs, key) || isCardDesign(key);
function load(key: string): Promise<Loaded> | undefined {
  if (isCardDesign(key)) return cardDesigns[key]().then((mod) => ({ key, kind: 'card', mod }));
  return designs[key]?.().then((mod) => ({ key, kind: 'wedding', mod }));
}
function useTheme(href: string | null, hue: number | null) {
  const key = href && hue !== null ? `${href}|${hue}` : '';
  const [theme, setTheme] = useState<{ key: string; css: string } | null>(null);
  useEffect(() => {
    if (!href || hue === null) return;
    let alive = true;
    void loadSheet(href).then((text) => {
      if (alive) setTheme({ key: `${href}|${hue}`, css: retheme(text, hue) });
    });
    return () => {
      alive = false;
    };
  }, [href, hue]);
  if (!key) return { css: undefined, ready: true };
  return { css: theme?.css, ready: !!theme };
}
export function useDesignMeta(key: string): DesignTexts | null {
  const [loaded, setLoaded] = useState<{ key: string; meta: DesignTexts } | null>(null);
  useEffect(() => {
    let alive = true;
    void load(key)?.then((result) => {
      if (alive) setLoaded({ key, meta: { texts: result.mod.meta.texts, labels: result.kind === 'card' ? result.mod.meta.labels : {}, linked: result.kind === 'wedding' ? (result.mod.meta.linked ?? []) : [], modules: result.kind === 'card' ? (result.mod.meta.modules ?? []) : [], lock: result.kind === 'card' && !!result.mod.meta.lock } });
    });
    return () => {
      alive = false;
    };
  }, [key]);
  return loaded?.key === key ? loaded.meta : null;
}
export function TemplateView({
  templateKey,
  data,
  title,
  onReady,
  motion = false,
}: {
  templateKey: string;
  data: TemplateData | CardData | null;
  title: string;
  onReady?: (win: Window) => void;
  motion?: boolean;
}) {
  const [loaded, setLoaded] = useState<Loaded | null>(null);
  useEffect(() => {
    let alive = true;
    void load(templateKey)?.then((result) => {
      if (alive) setLoaded(result);
    });
    return () => {
      alive = false;
    };
  }, [templateKey]);
  const [opening, setOpening] = useState<{ key: string; config: OpeningConfig | null } | null>(null);
  const wantOpening = motion && hasOpening(templateKey);
  useEffect(() => {
    if (!wantOpening) return;
    let alive = true;
    openings[templateKey]()
      .then((m) => alive && setOpening({ key: templateKey, config: m.default }))
      .catch(() => alive && setOpening({ key: templateKey, config: null }));
    return () => {
      alive = false;
    };
  }, [templateKey, wantOpening]);
  const cover = wantOpening && opening?.key === templateKey ? opening.config : null;
  const current = loaded && loaded.key === templateKey && (!wantOpening || opening?.key === templateKey) ? loaded : null;
  const hue = current?.kind === 'card' && data && 'product' in data ? data.hue : null;
  const theme = useTheme(current?.kind === 'card' ? current.mod.meta.css : null, hue);
  if (!current) return null;
  const { css, bodyClass } = current.mod.meta;
  let content;
  if (current.kind === 'card') {
    const Design = current.mod.default;
    content = <Design data={data && 'product' in data ? data : null} />;
  } else {
    content = <Render mod={current.mod} data={data && !('product' in data) ? data : null} motion={motion} opening={cover} />;
  }
  return (
    <TemplateFrame key={templateKey} css={css} bodyClass={bodyClass} title={title} onReady={onReady} themeCSS={theme.css} ready={theme.ready}>
      {content}
    </TemplateFrame>
  );
}