/**
 * ARENA — Energy-as-a-Service design tokens.
 * Mirrors web-template/src/styles.css: warm off-white canvas, deep forest-ink,
 * electric lime primary, emerald accent, sharp 0px corners, brutalist offset shadows.
 */

import '@/global.css';

import { Platform } from 'react-native';

export const Colors = {
  light: {
    text: '#0B1A13',
    foreground: '#0B1A13',
    background: '#FAFAF5',
    backgroundElement: '#F1F1E9',
    backgroundSelected: '#EFF4E4',
    card: '#FFFFFF',
    surface: '#FFFFFF',
    secondary: '#EFF4E4',
    muted: '#F1F1E9',
    textSecondary: '#4E5E55',
    mutedForeground: '#4E5E55',
    primary: '#B8F227',
    primaryForeground: '#0B1A13',
    accent: '#1F9D55',
    accentForeground: '#FCFCFC',
    destructive: '#DC2626',
    border: '#D6DCD0',
    borderStrong: '#091610',
    brandBlue: '#3B5BDB',
    brandOrange: '#E86A17',
    ink: '#091610',
    inkSoft: '#10241B',
    inkForeground: '#F5F6EF',
    inkMuted: '#99ABA0',
    inkBorder: 'rgba(255, 255, 255, 0.14)',
    gridLine: 'rgba(214, 220, 208, 0.55)',
    gridLineDark: 'rgba(255, 255, 255, 0.08)',
  },
  dark: {
    text: '#F5F6EF',
    foreground: '#F5F6EF',
    background: '#091610',
    backgroundElement: '#10241B',
    backgroundSelected: '#163024',
    card: '#10241B',
    surface: '#10241B',
    secondary: '#142B20',
    muted: '#10241B',
    textSecondary: '#99ABA0',
    mutedForeground: '#99ABA0',
    primary: '#B8F227',
    primaryForeground: '#0B1A13',
    accent: '#28B865',
    accentForeground: '#091610',
    destructive: '#EF4444',
    border: 'rgba(255, 255, 255, 0.14)',
    borderStrong: '#B8F227',
    brandBlue: '#5C7CFA',
    brandOrange: '#F07B2D',
    ink: '#091610',
    inkSoft: '#10241B',
    inkForeground: '#F5F6EF',
    inkMuted: '#99ABA0',
    inkBorder: 'rgba(255, 255, 255, 0.14)',
    gridLine: 'rgba(255, 255, 255, 0.07)',
    gridLineDark: 'rgba(255, 255, 255, 0.08)',
  },
} as const;

export type ThemeColor = keyof typeof Colors.light & keyof typeof Colors.dark;

export const Fonts = {
  display: 'BarlowCondensed_700Bold',
  displaySemi: 'BarlowCondensed_600SemiBold',
  displayExtra: 'BarlowCondensed_800ExtraBold',
  sans: 'IBMPlexSans_400Regular',
  sansMedium: 'IBMPlexSans_500Medium',
  sansSemi: 'IBMPlexSans_600SemiBold',
  sansBold: 'IBMPlexSans_700Bold',
  mono: 'IBMPlexMono_400Regular',
  monoSemi: 'IBMPlexMono_600SemiBold',
} as const;

export const Spacing = {
  half: 2,
  one: 4,
  two: 8,
  three: 16,
  four: 24,
  five: 32,
  six: 48,
  seven: 64,
} as const;

export const Radius = 0;
export const BlockShadowOffset = 6;
export const BottomTabInset = Platform.select({ ios: 56, android: 72 }) ?? 0;
export const MaxContentWidth = 1040;
