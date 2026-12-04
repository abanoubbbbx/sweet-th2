// src/theme/index.ts

export const Colors = {
  primary: '#C10562',
  primaryDark: '#A20452',
  deepPlum: '#7A0340',
  pinkLight: '#F3A6CB',
  tint: '#FDE8F2',
  background: '#FFF6FA',
  accentGold: '#F4B942',
  textDark: '#2B0F1E',
  textMuted: '#6B4A5B',
  border: '#F0D3E1',
  white: '#FFFFFF',
};

export const Typography = {
  // خطوط إنجليزي
  fontEnRegular: 'Poppins_400Regular',
  fontEnSemiBold: 'Poppins_600SemiBold',
  fontEnBold: 'Poppins_700Bold',
  
  // خطوط عربي
  fontArRegular: 'Cairo_400Regular',
  fontArSemiBold: 'Cairo_600SemiBold',
  fontArBold: 'Cairo_700Bold',
};

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
};

export const Radius = {
  card: 16,
  pill: 999,
};

export const Shadows = {
  card: {
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.10,
    shadowRadius: 20,
    elevation: 5,
  },
};