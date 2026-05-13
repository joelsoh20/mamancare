import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Button } from './Button';

interface EmptyStateProps {
  icon?: string;
  title: string;
  message?: string;
  actionLabel?: string;
  onAction?: () => void;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  icon = '📭', title, message, actionLabel, onAction,
}) => (
  <View style={styles.wrap}>
    <Text style={styles.icon}>{icon}</Text>
    <Text style={styles.title}>{title}</Text>
    {message && <Text style={styles.message}>{message}</Text>}
    {actionLabel && onAction && (
      <Button label={actionLabel} onPress={onAction} variant="secondary" />
    )}
  </View>
);

const styles = StyleSheet.create({
  wrap:    { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 40 },
  icon:    { fontSize: 52, marginBottom: 16 },
  title:   { fontSize: 18, fontWeight: '700', color: '#2D1F2D', marginBottom: 8, textAlign: 'center' },
  message: { fontSize: 14, color: '#6B5570', textAlign: 'center', lineHeight: 22, marginBottom: 20 },
});
