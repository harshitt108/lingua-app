export const typography = {
  fontFamily: {
    regular: 'Poppins-Regular',
    medium: 'Poppins-Medium',
    semiBold: 'Poppins-SemiBold',
    bold: 'Poppins-Bold',
  },
  scale: {
    h1: { size: 32, weight: 'bold' as const, lineHeight: 1.2 },
    h2: { size: 24, weight: 'semiBold' as const, lineHeight: 1.3 },
    h3: { size: 20, weight: 'semiBold' as const, lineHeight: 1.3 },
    h4: { size: 16, weight: 'medium' as const, lineHeight: 1.4 },
    bodyLg: { size: 16, weight: 'regular' as const, lineHeight: 1.6 },
    bodyMd: { size: 14, weight: 'regular' as const, lineHeight: 1.6 },
    bodySm: { size: 13, weight: 'regular' as const, lineHeight: 1.6 },
    caption: { size: 11, weight: 'regular' as const, lineHeight: 1.4 },
  },
} as const;
