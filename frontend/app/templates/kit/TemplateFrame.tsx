'use client';
import { type ReactNode, useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
const attr = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const shell = (css: string, bodyClass: string) =>
  `<!DOCTYPE html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><link rel="stylesheet" href="${attr(css)}"><link rel="stylesheet" href="/templates/styles/Motion.css"><link rel="stylesheet" href="/templates/styles/Gallery.css?v=1"></head><body class="${attr(bodyClass)}"></body></html>`;
export function TemplateFrame({
  css,
  bodyClass,
  title,
  onReady,
  themeCSS,
  ready = true,
  children,
}: {
  css: string;
  bodyClass: string;
  title: string;
  onReady?: (win: Window) => void;
  themeCSS?: string;
  ready?: boolean;
  children: ReactNode;
}) {
  const [mounted, setMounted] = useState(false);
  const [doc, setDoc] = useState<Document | null>(null);
  useEffect(() => setMounted(true), []);
  useEffect(() => {
    if (!doc) return;
    let style = doc.getElementById('theme');
    if (!themeCSS) {
      style?.remove();
      return;
    }
    if (!style) {
      style = doc.createElement('style');
      style.id = 'theme';
      doc.head.append(style);
    }
    style.textContent = themeCSS;
  }, [doc, themeCSS]);
  if (!mounted) return null;
  return (
    <>
      <iframe
        srcDoc={shell(css, bodyClass)}
        title={title}
        style={{ border: 0, width: '100%', height: '100%', display: 'block' }}
        onLoad={(e) => {
          const frame = e.currentTarget;
          setDoc(frame.contentDocument);
          if (frame.contentWindow) onReady?.(frame.contentWindow);
        }}
      />
      {doc?.body && ready && createPortal(children, doc.body)}
    </>
  );
}