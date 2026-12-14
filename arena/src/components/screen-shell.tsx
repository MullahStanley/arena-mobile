import type { PropsWithChildren } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { SiteFooter } from '@/components/site/site-footer';
import { SiteHeader } from '@/components/site/site-header';
import { WhatsAppContact } from '@/components/site/whatsapp-contact';
import { BottomTabInset, MaxContentWidth } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type ScreenShellProps = PropsWithChildren<{
  /** Hide the global WhatsApp band (e.g. on Privacy if desired, though web-template shows it everywhere). */
  hideWhatsAppBand?: boolean;
}>;

/**
 * Full-bleed responsive scroll shell matching web-template's vertical band rhythm:
 * SiteHeader -> Page content -> WhatsAppContact band -> SiteFooter.
 */
export function ScreenShell({ children, hideWhatsAppBand = false }: ScreenShellProps) {
  const safeAreaInsets = useSafeAreaInsets();
  const theme = useTheme();

  const topPadding = process.env.EXPO_OS === 'web' ? 68 : safeAreaInsets.top;
  const bottomPadding =
    process.env.EXPO_OS === 'web' ? 0 : safeAreaInsets.bottom + BottomTabInset;

  return (
    <View style={[styles.root, { backgroundColor: theme.background }]}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[
          styles.contentContainer,
          {
            paddingTop: topPadding,
            paddingBottom: bottomPadding,
          },
        ]}
        keyboardShouldPersistTaps="handled">
        <View style={styles.inner}>
          <SiteHeader />
          {children}
          {!hideWhatsAppBand && <WhatsAppContact />}
          <SiteFooter />
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  contentContainer: {
    alignItems: 'center',
  },
  inner: {
    width: '100%',
    maxWidth: MaxContentWidth,
  },
});
