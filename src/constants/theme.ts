/**
 * Sistema de diseño de nosfalta1.
 * App dark-first, acento verde "cancha". Los tokens vienen del diseño UI del MVP.
 */

import '@/global.css';

import { Platform } from 'react-native';

/** Paleta base de la app (misma que el diseño de las pantallas). */
export const Palette = {
  bg: '#0B0F0C',
  surface: '#141915',
  surfaceElevated: '#1A211C',
  primary: '#3BD67A',
  primaryInk: '#06210F',
  amber: '#EBC34B',
  text: '#E8ECE9',
  textMuted: '#8A938C',
  textFaint: '#5F6862',
  line: '#242D26',
  danger: '#E56A6A',
} as const;

/**
 * Colores por esquema. La app es dark-first; el modo claro reusa la misma
 * identidad para no romper componentes del template.
 */
export const Colors = {
  light: {
    text: Palette.bg,
    background: '#F3F6F1',
    backgroundElement: '#FFFFFF',
    backgroundSelected: '#E4EDE4',
    textSecondary: '#54615A',
    primary: '#178A4E',
    border: '#DBE1DB',
  },
  dark: {
    text: Palette.text,
    background: Palette.bg,
    backgroundElement: Palette.surface,
    backgroundSelected: Palette.surfaceElevated,
    textSecondary: Palette.textMuted,
    primary: Palette.primary,
    border: Palette.line,
  },
} as const;

export type ThemeColor = keyof typeof Colors.light & keyof typeof Colors.dark;

/** Familias tipográficas registradas en _layout.tsx con expo-font. */
export const Fonts = {
  /** Seanor — display / marca / títulos (sin acentos ni ñ). */
  display: 'Seanor',
  /** Larke Neue — interfaz y cuerpo (soporta español completo). */
  body: 'LarkeNeue-Regular',
  bodyBold: 'LarkeNeue-Bold',
  bodyThin: 'LarkeNeue-Thin',
} as const;

export const Spacing = {
  half: 2,
  one: 4,
  two: 8,
  three: 16,
  four: 24,
  five: 32,
  six: 64,
} as const;

export const Radius = {
  sm: 9,
  md: 12,
  lg: 14,
  pill: 999,
} as const;

export const BottomTabInset = Platform.select({ ios: 50, android: 80 }) ?? 0;
export const MaxContentWidth = 800;
