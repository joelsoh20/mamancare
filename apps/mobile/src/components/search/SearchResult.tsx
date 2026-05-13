import React from 'react';
import { TouchableOpacity, View, Text, StyleSheet } from 'react-native';
import { COLORS } from '../../constants';

interface SearchResultProps {
  type: 'article' | 'recipe' | 'vaccine';
  title: string;
  subtitle?: string;
  onPress: () => void;
}

const TYPE_CONFIG = {
  article: { icon: '📖', color: COLORS.primary },
  recipe:  { icon: '🥣', color: COLORS.teal },
  vaccine: { icon: '💉', color: COLORS.secondary },
};

export const SearchResult: React.FC<SearchResultProps> = ({ type, title, subtitle, onPress }) => {
  const { icon, color } = TYPE_CONFIG[type];
  return (
    <TouchableOpacity style={styles.row} onPress={onPress} activeOpacity={0.85}>
      <View style={[styles.iconWrap, { backgroundColor: color + '20' }]}>
        <Text style={styles.icon}>{icon}</Text>
      </View>
      <View style={styles.content}>
        <Text style={styles.title} numberOfLines={1}>{title}</Text>
        {subtitle && <Text style={styles.subtitle} numberOfLines={1}>{subtitle}</Text>}
      </View>
      <Text style={styles.arrow}>›</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row', alignItems: 'center', gap: 12,
    backgroundColor: '#fff', borderRadius: 14, padding: 12, marginBottom: 8,
    shadowColor: '#2D1F2D', shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06, shadowRadius: 4, elevation: 2,
  },
  iconWrap: { width: 40, height: 40, borderRadius: 12, justifyContent: 'center', alignItems: 'center' },
  icon:     { fontSize: 20 },
  content:  { flex: 1 },
  title:    { fontSize: 14, fontWeight: '600', color: '#2D1F2D' },
  subtitle: { fontSize: 12, color: '#A894A8', marginTop: 2 },
  arrow:    { fontSize: 20, color: '#A894A8' },
});
