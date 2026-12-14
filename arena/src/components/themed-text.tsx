import { StyleSheet, Text, type TextProps } from 'react-native';

import { Fonts, ThemeColor } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export type ThemedTextProps = TextProps & {
  type?:
    | 'default'
    | 'display'
    | 'displayXl'
    | 'displaySm'
    | 'eyebrow'
    | 'small'
    | 'smallBold'
    | 'subtitle'
    | 'title'
    | 'mono'
    | 'monoBold'
    | 'link'
    | 'linkPrimary'
    | 'code';
  themeColor?: ThemeColor;
};

export function ThemedText({ style, type = 'default', themeColor, ...rest }: ThemedTextProps) {
  const theme = useTheme();
  const color =
    type === 'eyebrow'
      ? theme.accent
      : type === 'linkPrimary'
        ? theme.accent
        : theme[themeColor ?? 'text'];

  return <Text style={[{ color }, styles[type], style]} {...rest} />;
}

const styles = StyleSheet.create({
  default: {
    fontFamily: Fonts.sans,
    fontSize: 16,
    lineHeight: 24,
  },
  displayXl: {
    fontFamily: Fonts.displayExtra,
    fontSize: 52,
    lineHeight: 49,
    letterSpacing: -0.5,
    textTransform: 'uppercase',
  },
  display: {
    fontFamily: Fonts.display,
    fontSize: 36,
    lineHeight: 35,
    letterSpacing: -0.35,
    textTransform: 'uppercase',
  },
  displaySm: {
    fontFamily: Fonts.display,
    fontSize: 24,
    lineHeight: 24,
    letterSpacing: -0.2,
    textTransform: 'uppercase',
  },
  eyebrow: {
    fontFamily: Fonts.monoSemi,
    fontSize: 11,
    lineHeight: 16,
    letterSpacing: 2.1,
    textTransform: 'uppercase',
  },
  small: {
    fontFamily: Fonts.sans,
    fontSize: 14,
    lineHeight: 20,
  },
  smallBold: {
    fontFamily: Fonts.sansSemi,
    fontSize: 14,
    lineHeight: 20,
  },
  title: {
    fontFamily: Fonts.displayExtra,
    fontSize: 44,
    lineHeight: 42,
    letterSpacing: -0.4,
    textTransform: 'uppercase',
  },
  subtitle: {
    fontFamily: Fonts.display,
    fontSize: 28,
    lineHeight: 28,
    textTransform: 'uppercase',
  },
  mono: {
    fontFamily: Fonts.mono,
    fontSize: 12,
    lineHeight: 18,
  },
  monoBold: {
    fontFamily: Fonts.monoSemi,
    fontSize: 12,
    lineHeight: 18,
    letterSpacing: 1.5,
    textTransform: 'uppercase',
  },
  link: {
    fontFamily: Fonts.sansMedium,
    fontSize: 14,
    lineHeight: 22,
  },
  linkPrimary: {
    fontFamily: Fonts.monoSemi,
    fontSize: 12,
    lineHeight: 20,
    letterSpacing: 1.4,
    textTransform: 'uppercase',
  },
  code: {
    fontFamily: Fonts.mono,
    fontSize: 12,
    lineHeight: 18,
  },
});
