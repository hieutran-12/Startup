export type ParticleType = 'heart' | 'petal' | 'leaf' | 'happiness' | 'sparkle' | 'confetti' | 'flower';
export type Sway = {
  origin?: string;
  amplitude?: number;
  duration?: number;
  delay?: number;
  tipAt?: 'top' | 'bottom' | 'left' | 'right';
  noiseScale?: number;
};
export type CoverImage = {
  src: string;
  className: string;
  innerClassName?: string;
  above?: boolean;
  fly?: boolean;
  sway?: Sway;
  float?: number;
  floatDelay?: number;
};
export type OpeningConfig = {
  v: 1;
  id: string;
  theme: {
    background: string;
    baseColor?: string;
    glass?: { blur: string; tint?: string };
    cardBg: string;
    cardBlend?: string;
    cardBackdrop?: string;
    textPrimary: string;
    textSecondary: string;
    accent: string;
    dividerColor?: string;
    buttonBg: string;
    buttonText: string;
    contentMaxWidth?: string;
    inviteMessageClass?: string;
    nameFill?: { fill: string; stroke?: string; strokeWidth?: string };
    nameAutoFit?: boolean;
  };
  fonts: { couple: string; accent: string; ampersand: string };
  particles: { type: ParticleType; colors: string[] };
  seal: { kind: 'heart' } | { kind: 'mask' } | { kind: 'image'; src: string; className?: string };
  images: CoverImage[];
  autoScroll?: boolean;
  sample: { groom: string; bride: string; date?: string };
};
export type OpeningModule = { default: OpeningConfig };
