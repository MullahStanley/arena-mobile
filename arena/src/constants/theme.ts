/**
 * Arena restrained Green & White design tokens.
 * White and neutral surfaces carry 85%+ of the UI; forest green acts as intentional brand accent.
 */

import '@/global.css';

import { Platform } from 'react-native';

export const Colors = {
  light: {
    text: '#111814',
    background: '#FFFFFF',
    backgroundElement: '#F7F8F7',
    backgroundSelected: '#ECF4EE',
    backgroundDeep: '#1F2937',
    backgroundAccent: '#166534',
    surface: '#FFFFFF',
    surfaceAlt: '#F0F6F2',
    border: '#E2E6E3',
    borderStrong: '#CBD4CE',
    textSecondary: '#55615A',
    textOnGreen: '#FFFFFF',
    textOnGreenMuted: '#CBD5E1',
    primary: '#166534',
    primaryLight: '#228B4E',
    primaryDark: '#113A22',
    badgeText: '#166534',
    mint: '#DCFCE7',
    glassOnGreen: 'rgba(255, 255, 255, 0.14)',
    glassOnGreenSoft: 'rgba(255, 255, 255, 0.10)',
    glassOnGreenBorder: 'rgba(255, 255, 255, 0.22)',
    mintPillBg: '#ECF4EE',
    deepInkOnMint: '#113A22',
  },
  dark: {
    text: '#F5F7F5',
    background: '#0B120E',
    backgroundElement: '#121C16',
    backgroundSelected: '#192B20',
    backgroundDeep: '#111827',
    backgroundAccent: '#228B4E',
    surface: '#111A15',
    surfaceAlt: '#16261D',
    border: '#233329',
    borderStrong: '#2F4538',
    textSecondary: '#9CA9A1',
    textOnGreen: '#FFFFFF',
    textOnGreenMuted: '#CBD5E1',
    primary: '#34A867',
    primaryLight: '#4ADE80',
    primaryDark: '#166534',
    badgeText: '#86EFAC',
    mint: '#86EFAC',
    glassOnGreen: 'rgba(255, 255, 255, 0.12)',
    glassOnGreenSoft: 'rgba(255, 255, 255, 0.08)',
    glassOnGreenBorder: 'rgba(255, 255, 255, 0.18)',
    mintPillBg: '#16261D',
    deepInkOnMint: '#0B120E',
  },
} as const;

export type ThemeColor = keyof typeof Colors.light & keyof typeof Colors.dark;

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: 'system-ui',
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: 'ui-serif',
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: 'ui-rounded',
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: 'var(--font-display)',
    serif: 'var(--font-serif)',
    rounded: 'var(--font-rounded)',
    mono: 'var(--font-mono)',
  },
});

export const Spacing = {
  half: 2,
  one: 4,
  two: 8,
  three: 16,
  four: 24,
  five: 32,
  six: 64,
} as const;

export const BottomTabInset = Platform.select({ ios: 50, android: 80 }) ?? 0;
export const MaxContentWidth = 1040;
