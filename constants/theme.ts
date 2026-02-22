/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
 */

import { Platform } from 'react-native';

// Primary brand colors
const primary50 = '#eff6ff';
const primary100 = '#dbeafe';
const primary200 = '#bfdbfe';
const primary300 = '#93c5fd';
const primary400 = '#60a5fa';
const primary500 = '#3b82f6';
const primary600 = '#2563eb';
const primary700 = '#1d4ed8';
const primary800 = '#1e40af';
const primary900 = '#1e3a8a';

// Secondary colors
const secondary50 = '#f8fafc';
const secondary100 = '#f1f5f9';
const secondary200 = '#e2e8f0';
const secondary300 = '#cbd5e1';
const secondary400 = '#94a3b8';
const secondary500 = '#64748b';
const secondary600 = '#475569';
const secondary700 = '#334155';
const secondary800 = '#1e293b';
const secondary900 = '#0f172a';

// Success colors
const success50 = '#f0fdf4';
const success100 = '#dcfce7';
const success200 = '#bbf7d0';
const success300 = '#86efac';
const success400 = '#4ade80';
const success500 = '#22c55e';
const success600 = '#16a34a';
const success700 = '#15803d';
const success800 = '#166534';
const success900 = '#14532d';

// Warning colors
const warning50 = '#fffbeb';
const warning100 = '#fef3c7';
const warning200 = '#fde68a';
const warning300 = '#fcd34d';
const warning400 = '#fbbf24';
const warning500 = '#f59e0b';
const warning600 = '#d97706';
const warning700 = '#b45309';
const warning800 = '#92400e';
const warning900 = '#78350f';

// Error colors
const error50 = '#fef2f2';
const error100 = '#fee2e2';
const error200 = '#fecaca';
const error300 = '#fca5a5';
const error400 = '#f87171';
const error500 = '#ef4444';
const error600 = '#dc2626';
const error700 = '#b91c1c';
const error800 = '#991b1b';
const error900 = '#7f1d1d';

const tintColorLight = primary600;
const tintColorDark = '#fff';

export const Colors = {
  light: {
    // Base colors
    text: secondary900,
    textSecondary: secondary600,
    background: '#ffffff',
    surface: '#ffffff',
    border: secondary200,
    
    // Brand colors
    primary: primary600,
    primaryLight: primary100,
    primaryDark: primary800,
    
    // Status colors
    success: success500,
    successLight: success100,
    warning: warning500,
    warningLight: warning100,
    error: error500,
    errorLight: error100,
    
    // UI elements
    tint: tintColorLight,
    icon: secondary500,
    tabIconDefault: secondary400,
    tabIconSelected: tintColorLight,
    
    // Gradients
    gradientStart: primary500,
    gradientEnd: primary700,
  },
  dark: {
    // Base colors
    text: '#f1f5f9',
    textSecondary: secondary300,
    background: '#0f172a',
    surface: '#1e293b',
    border: secondary700,
    
    // Brand colors
    primary: primary400,
    primaryLight: primary900,
    primaryDark: primary200,
    
    // Status colors
    success: success400,
    successLight: success900,
    warning: warning400,
    warningLight: warning900,
    error: error400,
    errorLight: error900,
    
    // UI elements
    tint: tintColorDark,
    icon: secondary400,
    tabIconDefault: secondary500,
    tabIconSelected: tintColorDark,
    
    // Gradients
    gradientStart: primary400,
    gradientEnd: primary600,
  },
};

// Spacing scale
export const Spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

// Border radius scale
export const BorderRadius = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  full: 9999,
};

// Elevation (shadow) levels
export const Elevation = {
  1: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 1,
  },
  2: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 2,
  },
  3: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 3,
  },
  4: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 12,
    elevation: 4,
  },
};

// Typography
export const Typography = {
  heading1: {
    fontSize: 32,
    fontWeight: '700' as const,
    lineHeight: 40,
    letterSpacing: -0.5,
  },
  heading2: {
    fontSize: 28,
    fontWeight: '600' as const,
    lineHeight: 36,
    letterSpacing: -0.25,
  },
  heading3: {
    fontSize: 24,
    fontWeight: '600' as const,
    lineHeight: 32,
  },
  heading4: {
    fontSize: 20,
    fontWeight: '600' as const,
    lineHeight: 28,
  },
  bodyLarge: {
    fontSize: 18,
    fontWeight: '400' as const,
    lineHeight: 28,
  },
  body: {
    fontSize: 16,
    fontWeight: '400' as const,
    lineHeight: 24,
  },
  bodySmall: {
    fontSize: 14,
    fontWeight: '400' as const,
    lineHeight: 20,
  },
  caption: {
    fontSize: 12,
    fontWeight: '400' as const,
    lineHeight: 16,
  },
  button: {
    fontSize: 16,
    fontWeight: '500' as const,
    lineHeight: 24,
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
