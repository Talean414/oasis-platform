// Single source of design tokens for the employee app. Both screens and every
// shared component import from here — this is what keeps Login, the
// calculator, and every card/button/input looking like one product instead
// of two independently-styled screens.

export const colors = {
  bg: '#0a0a0a',
  surface: '#141414',
  surfaceHigh: '#1e1e1e',
  border: '#2a2a2a',
  borderLight: '#1f1f1f',

  text: '#f4f4f5',
  textMid: '#a1a1aa',
  textDim: '#52525b',
  white: '#ffffff',

  accent: '#4f46e5',
  accentDim: '#1e1b4b',
  accentBorder: '#312e81',

  green: '#22c55e',
  greenDim: '#14532d',
  greenBorder: '#166534',

  red: '#e11d48',
  redDim: '#4c0519',
  redBorder: '#9f1239',

  amber: '#f59e0b',
  amberDim: '#451a03',
  amberBorder: '#92400e',
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
} as const;

export const radii = {
  sm: 8,
  md: 10,
  lg: 14,
  xl: 16,
} as const;

export const fontSize = {
  label: 11,   // uppercase small section/field labels
  caption: 12,
  body: 13,
  bodyLg: 15,
  title: 17,
  heading: 20,
  display: 26, // login brand mark
} as const;

// ── Settings-driven customization ───────────────────────────────────────────
// The app stays dark-only (a kiosk used in one fixed lighting environment
// doesn't need a light theme, and a real one would mean threading a
// ThemeProvider through every screen). Accent color, text size, and grid
// density are the personalization surface instead — small, static lookups
// keyed by apps/employee/src/store/settings.store.ts's persisted choice.

export type AccentTheme = 'indigo' | 'emerald' | 'rose' | 'amber';
export type FontScale = 'small' | 'medium' | 'large';
export type GridDensity = 'compact' | 'comfortable' | 'spacious';

export const accentThemes: Record<AccentTheme, { accent: string; accentDim: string; accentBorder: string }> = {
  indigo: { accent: '#4f46e5', accentDim: '#1e1b4b', accentBorder: '#312e81' },
  emerald: { accent: '#10b981', accentDim: '#064e3b', accentBorder: '#065f46' },
  rose: { accent: '#f43f5e', accentDim: '#4c0519', accentBorder: '#9f1239' },
  amber: { accent: '#f59e0b', accentDim: '#451a03', accentBorder: '#92400e' },
};

export function getAccent(theme: AccentTheme) {
  return accentThemes[theme];
}

// Wide enough deltas to be unmistakable on a small phone screen — a 5-10%
// nudge reads as "broken", not "smaller/bigger".
const fontScaleMultipliers: Record<FontScale, number> = {
  small: 0.82,
  medium: 1,
  large: 1.3,
};

export function getFontSize(scale: FontScale): typeof fontSize {
  const m = fontScaleMultipliers[scale];
  if (m === 1) return fontSize;
  return Object.fromEntries(
    Object.entries(fontSize).map(([key, value]) => [key, Math.round(value * m)]),
  ) as typeof fontSize;
}

export const gridCellWidths: Record<GridDensity, number> = {
  compact: 50,
  comfortable: 68,
  spacious: 96,
};

// The quantity input inside each size card scales with density too —
// otherwise the inner box stays a fixed size while only its outer card
// grows/shrinks, which barely reads as a density change at all.
export const gridInputWidths: Record<GridDensity, number> = {
  compact: 38,
  comfortable: 48,
  spacious: 64,
};
