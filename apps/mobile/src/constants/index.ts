export const COLORS = {
  primary:   '#E8707A',
  primaryLight: '#F5A0A8',
  primaryDark:  '#C04E59',
  secondary: '#5B9BD5',
  accent:    '#F4A261',
  teal:      '#2EC4B6',
  lavender:  '#A78BCC',
  surface:   '#FFFFFF',
  card:      '#F9F4F4',
  muted:     '#F2EDF0',
  textPrimary:   '#2D1F2D',
  textSecondary: '#6B5570',
  textMuted:     '#A894A8',
  border:    '#EAE0EA',
  white:     '#FFFFFF',
  black:     '#000000',
};

// Couleur par module
export const MODULE_COLORS: Record<string, string> = {
  fertilite:  '#F4A261',
  grossesse:  '#E8707A',
  naissance:  '#A78BCC',
  nourrisson: '#2EC4B6',
  nutrition:  '#5BC36A',
  sante:      '#5B9BD5',
};

export const MODULE_ICONS: Record<string, string> = {
  fertilite:  '🌱',
  grossesse:  '🤰',
  naissance:  '👶',
  nourrisson: '🍼',
  nutrition:  '🥣',
  sante:      '💉',
};

export const API_BASE_URL = __DEV__
  ? 'http://192.168.1.100:3000/api' // ← Remplace par ton IP locale
  : 'https://api.smi-app.com/api';

export const SPACING = {
  xs: 4, sm: 8, md: 16, lg: 24, xl: 32, xxl: 48,
};
