import { colors } from '@/theme/colors';
import { typography } from '@/theme/typography';

export { colors, typography };

export const Colors = {
  light: {
    text: colors.neutral.primary,
    background: colors.neutral.background,
    tint: colors.brand.purple,
    icon: colors.neutral.secondary,
    tabIconDefault: colors.neutral.secondary,
    tabIconSelected: colors.brand.purple,
  },
  dark: {
    text: '#ECEDEE',
    background: '#151718',
    tint: colors.brand.purple,
    icon: '#9BA1A6',
    tabIconDefault: '#9BA1A6',
    tabIconSelected: colors.brand.purple,
  },
};

export const Fonts = typography.fontFamily;
