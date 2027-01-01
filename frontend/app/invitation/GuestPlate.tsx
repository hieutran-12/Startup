'use client';
import { useEffect, useState } from 'react';
import { openingLockClass } from '@/app/templates/opening/OpeningLayer';
import styles from './InvitationView.module.css';
const hideAfter = 40;
export function GuestPlate({ name, win }: { name: string; win: Window | null }) {
  const [hidden, setHidden] = useState(false);
  const [coverVisible, setCoverVisible] = useState(false);
  useEffect(() => {
    if (!win) return;
    const doc = win.document;
    const root = doc.documentElement;
    const updateCover = () => setCoverVisible(root.classList.contains(openingLockClass));
    const watchCover = new MutationObserver(updateCover);
    watchCover.observe(root, { attributes: true, attributeFilter: ['class'] });
    updateCover();
    const onScroll = (e: Event) => {
      const box = e.target === doc ? doc.scrollingElement : (e.target as Element | null);
      if (box && box.scrollTop > hideAfter) setHidden(true);
    };
    doc.addEventListener('scroll', onScroll, { capture: true, passive: true });
    return () => {
      watchCover.disconnect();
      doc.removeEventListener('scroll', onScroll, { capture: true });
    };
  }, [win]);
  if (coverVisible) return null;
  return (
    <div className={styles.plate} data-hidden={hidden} aria-hidden={hidden}>
      <span>Trân Trọng Kính Mời</span>
      <b>{name}</b>
    </div>
  );
}