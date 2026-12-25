import { type InviteConcept, moodOf } from '../data';
import type { StyleKey } from '../data';
export const themes: Record<StyleKey, { bg: string; panel: string; fg: string; accent: string; onAccent: string }> = {
  pastel: { bg: '#f1ebfb', panel: '#fffaf4', fg: '#4b3566', accent: '#b8477a', onAccent: '#fff' },
  romantic: { bg: '#2c0912', panel: '#43111f', fg: '#f6e4d6', accent: '#d08a5a', onAccent: '#2c0912' },
  luxury: { bg: '#07231c', panel: '#0f3d31', fg: '#f4ecd8', accent: '#c9a45c', onAccent: '#07231c' },
  kawaii: { bg: '#fff0c9', panel: '#ffffff', fg: '#5a2c2c', accent: '#d8432f', onAccent: '#fff' },
  fantasy: { bg: '#171a4a', panel: '#272a66', fg: '#f7f0ff', accent: '#ffd98c', onAccent: '#171a4a' },
  minimal: { bg: '#ece7df', panel: '#f7f4ee', fg: '#171614', accent: '#1f3fd0', onAccent: '#fff' },
  playful: { bg: '#1c3fd1', panel: '#fffaf0', fg: '#fffaf0', accent: '#f6c453', onAccent: '#172a86' },
};
export const themeVars = (concept: InviteConcept) => {
  const t = themes[concept.mood];
  return { '--bg': t.bg, '--panel': t.panel, '--fg': t.fg, '--accent': t.accent, '--onAccent': t.onAccent, '--display': moodOf(concept.mood).display, '--panelFg': concept.mood === 'playful' ? '#172a86' : t.fg } as Record<string, string>;
};
