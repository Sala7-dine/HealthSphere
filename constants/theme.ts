/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
 */

import { Platform } from 'react-native';

const tintColorLight = '#0a7ea4';
const tintColorDark = '#fff';

export const Colors = {
  light: {
    text: '#11181C',
    background: '#fff',
    tint: tintColorLight,
    icon: '#687076',
    tabIconDefault: '#687076',
    tabIconSelected: tintColorLight,
  },
  dark: {
    text: '#ECEDEE',
    background: '#151718',
    tint: tintColorDark,
    icon: '#9BA1A6',
    tabIconDefault: '#9BA1A6',
    tabIconSelected: tintColorDark,
  },
};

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
  android: {
    /** Android `Roboto` */
    sans: 'Roboto',
    /** Android `Roboto Slab` */
    serif: 'Roboto Slab',
    /** Android `Roboto Rounded` */
    rounded: 'Roboto Rounded',
    /** Android `Roboto Mono` */
    mono: 'Roboto Mono',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded: "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
});

// ─────────────────────────────────────────────
// Design-token theme used in all redesigned screens
// ─────────────────────────────────────────────
export interface AppTheme {
  bg: string;
  card: string;
  text: string;
  textMuted: string;
  textFaint: string;
  divider: string;
  circleBg: string;
  closeBg: string;
  closeTxt: string;
  selectorPill: string;
  viewAllBg: string;
  viewAllBorder: string;
  ctaBg: string;
  ctaTxt: string;
  actionBg: string;
  actionTxt: string;
  blobPink: string;
  blobBlue: string;
  pillBg: string;
  keyBg: string;
  statusBar: 'dark' | 'light';
}

const LIGHT: AppTheme = {
  bg: '#F2F4F7',
  card: '#fff',
  text: '#1A1A1A',
  textMuted: '#8E8E93',
  textFaint: '#C7C7CC',
  divider: '#F2F4F7',
  circleBg: '#fff',
  closeBg: '#E5E5EA',
  closeTxt: '#3C3C43',
  selectorPill: '#F2F4F7',
  viewAllBg: '#F2F4F7',
  viewAllBorder: '#E0E0E0',
  ctaBg: '#1A1A1A',
  ctaTxt: '#fff',
  actionBg: '#fff',
  actionTxt: '#1A1A1A',
  blobPink: '#FFD6E0',
  blobBlue: '#C8D8FF',
  pillBg: '#fff',
  keyBg: '#fff',
  statusBar: 'dark',
};

const DARK: AppTheme = {
  bg: '#1C1C1E',
  card: '#2C2C2E',
  text: '#F2F2F7',
  textMuted: '#8E8E93',
  textFaint: '#48484A',
  divider: '#3A3A3C',
  circleBg: '#3A3A3C',
  closeBg: '#3A3A3C',
  closeTxt: '#EBEBF5',
  selectorPill: '#3A3A3C',
  viewAllBg: '#2C2C2E',
  viewAllBorder: '#48484A',
  ctaBg: '#F2F2F7',
  ctaTxt: '#1A1A1A',
  actionBg: '#2C2C2E',
  actionTxt: '#F2F2F7',
  blobPink: '#3A1020',
  blobBlue: '#102040',
  pillBg: '#2C2C2E',
  keyBg: '#2C2C2E',
  statusBar: 'light',
};

export function getTheme(isDark: boolean): AppTheme {
  return isDark ? DARK : LIGHT;
}
