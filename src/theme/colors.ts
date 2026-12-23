export const lightColors = {
  background: '#FFF8EE',
  surface: '#FFFFFF',
  surfaceSecondary: '#F6E7D5',

  primary: '#B9471B',
  primaryForeground: '#FFFFFF',
  accent: '#FF914D',

  text: '#38251F',
  textSecondary: '#73594E',
  border: '#EAD8C5',
};

export type ThemeColors = typeof lightColors;

export const darkColors: ThemeColors = {
  background: '#201715',
  surface: '#30221F',
  surfaceSecondary: '#3C2A24',
  primary: '#FFAE73',
  primaryForeground: '#201715',
  accent: '#FFAE73',
  text: '#FFF3E5',
  textSecondary: '#D3B8AA',
  border: '#46312A',
};

export const colors = lightColors;