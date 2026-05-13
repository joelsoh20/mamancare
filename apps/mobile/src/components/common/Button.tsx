import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { COLORS } from '../../constants';

interface ButtonProps {
  label: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'ghost';
  loading?: boolean;
  disabled?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  label, onPress, variant = 'primary', loading = false, disabled = false,
}) => (
  <TouchableOpacity
    style={[styles.btn, styles[variant], (disabled || loading) && styles.disabled]}
    onPress={onPress}
    disabled={disabled || loading}
    activeOpacity={0.85}
  >
    {loading
      ? <ActivityIndicator color={variant === 'primary' ? '#fff' : COLORS.primary} />
      : <Text style={[styles.label, styles[`label_${variant}` as keyof typeof styles]]}>{label}</Text>
    }
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  btn:       { borderRadius: 14, paddingVertical: 14, paddingHorizontal: 24, alignItems: 'center', justifyContent: 'center' },
  primary:   { backgroundColor: COLORS.primary },
  secondary: { backgroundColor: COLORS.primary + '18', borderWidth: 1, borderColor: COLORS.primary },
  ghost:     { backgroundColor: 'transparent' },
  disabled:  { opacity: 0.5 },
  label:     { fontSize: 15, fontWeight: '700' },
  label_primary:   { color: '#fff' },
  label_secondary: { color: COLORS.primary },
  label_ghost:     { color: COLORS.primary },
});
