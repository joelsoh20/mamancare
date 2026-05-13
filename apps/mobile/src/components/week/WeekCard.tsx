import React from 'react';
import { TouchableOpacity, View, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS } from '../../constants';

interface WeekCardProps {
  weekNumber: number;
  title: string;
  babySize?: string;
  isActive?: boolean;
  isCurrent?: boolean;
  onPress: () => void;
}

export const WeekCard: React.FC<WeekCardProps> = ({
  weekNumber, title, babySize, isActive, isCurrent, onPress,
}) => {
  const trimester = weekNumber <= 12 ? 1 : weekNumber <= 26 ? 2 : 3;
  const trimColors: Record<number, [string, string]> = {
    1: [COLORS.primaryLight, COLORS.primary],
    2: ['#A78BCC', '#7C5FA8'],
    3: [COLORS.teal, '#1A9E92'],
  };

  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.88}>
      <LinearGradient
        colors={isActive ? trimColors[trimester] : ['#F2EDF0', '#EAE0EA']}
        start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}
        style={[styles.card, isCurrent && styles.currentCard]}
      >
        {isCurrent && (
          <View style={styles.currentBadge}>
            <Text style={styles.currentBadgeText}>Ma semaine</Text>
          </View>
        )}
        <Text style={[styles.weekNum, !isActive && styles.weekNumInactive]}>
          S{weekNumber}
        </Text>
        <Text style={[styles.title, !isActive && styles.titleInactive]} numberOfLines={2}>
          {title}
        </Text>
        {babySize && isActive && (
          <Text style={styles.babySize}>🍓 {babySize}</Text>
        )}
        <Text style={[styles.trimLabel, !isActive && styles.trimLabelInactive]}>
          T{trimester}
        </Text>
      </LinearGradient>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    width: 120, minHeight: 140, borderRadius: 18, padding: 14,
    marginRight: 10, justifyContent: 'space-between',
  },
  currentCard: {
    shadowColor: COLORS.primary, shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35, shadowRadius: 12, elevation: 8,
  },
  currentBadge: {
    backgroundColor: 'rgba(255,255,255,0.3)',
    borderRadius: 10, paddingHorizontal: 6, paddingVertical: 2,
    alignSelf: 'flex-start', marginBottom: 6,
  },
  currentBadgeText: { fontSize: 10, color: '#fff', fontWeight: '700' },
  weekNum:         { fontSize: 28, fontWeight: '800', color: '#fff' },
  weekNumInactive: { color: COLORS.textMuted },
  title:           { fontSize: 12, color: 'rgba(255,255,255,0.9)', fontWeight: '600', flex: 1 },
  titleInactive:   { color: COLORS.textSecondary },
  babySize:        { fontSize: 11, color: 'rgba(255,255,255,0.8)', marginTop: 4 },
  trimLabel:       { fontSize: 11, color: 'rgba(255,255,255,0.7)', fontWeight: '700', marginTop: 4 },
  trimLabelInactive: { color: COLORS.textMuted },
});
