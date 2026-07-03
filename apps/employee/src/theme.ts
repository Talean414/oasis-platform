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
