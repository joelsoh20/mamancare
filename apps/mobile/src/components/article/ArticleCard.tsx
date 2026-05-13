import React from 'react';
import { TouchableOpacity, View, Text, Image, StyleSheet } from 'react-native';
import { COLORS } from '../../constants';
import type { Article } from '@smi/types';

interface ArticleCardProps {
  article: Article;
  onPress: () => void;
  compact?: boolean;
}

export const ArticleCard: React.FC<ArticleCardProps> = ({ article, onPress, compact = false }) => {
  const translation = article.translation;

  if (compact) {
    return (
      <TouchableOpacity onPress={onPress} style={styles.compact} activeOpacity={0.85}>
        {article.coverImageUrl && (
          <Image source={{ uri: article.coverImageUrl }} style={styles.compactImage} />
        )}
        <View style={styles.compactContent}>
          <Text style={styles.compactTitle} numberOfLines={2}>{translation?.title}</Text>
          {article.readingTimeMin && (
            <Text style={styles.readTime}>⏱ {article.readingTimeMin} min</Text>
          )}
        </View>
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity onPress={onPress} style={styles.card} activeOpacity={0.88}>
      {article.coverImageUrl && (
        <Image source={{ uri: article.coverImageUrl }} style={styles.image} />
      )}
      <View style={styles.content}>
        {article.type === 'week' && (
          <View style={styles.weekBadge}>
            <Text style={styles.weekBadgeText}>Sem. {article.weekNumber}</Text>
          </View>
        )}
        <Text style={styles.title} numberOfLines={2}>{translation?.title}</Text>
        <Text style={styles.summary} numberOfLines={3}>{translation?.summary}</Text>
        <View style={styles.footer}>
          {article.readingTimeMin && (
            <Text style={styles.readTime}>⏱ {article.readingTimeMin} min de lecture</Text>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: 16, overflow: 'hidden',
    marginBottom: 16,
    shadowColor: '#2D1F2D', shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08, shadowRadius: 8, elevation: 3,
  },
  image: { width: '100%', height: 180 },
  content: { padding: 16 },
  weekBadge: {
    alignSelf: 'flex-start', backgroundColor: COLORS.primaryLight,
    paddingHorizontal: 10, paddingVertical: 3, borderRadius: 20, marginBottom: 8,
  },
  weekBadgeText: { fontSize: 12, color: COLORS.primaryDark, fontWeight: '700' },
  title:   { fontSize: 16, fontWeight: '700', color: COLORS.textPrimary, marginBottom: 6 },
  summary: { fontSize: 13, color: COLORS.textSecondary, lineHeight: 20, marginBottom: 10 },
  footer:  { flexDirection: 'row', alignItems: 'center' },
  readTime:{ fontSize: 12, color: COLORS.textMuted },

  // Compact
  compact: {
    flexDirection: 'row', backgroundColor: COLORS.card,
    borderRadius: 12, overflow: 'hidden', marginBottom: 10,
    shadowColor: '#000', shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06, shadowRadius: 4, elevation: 2,
  },
  compactImage:   { width: 80, height: 80 },
  compactContent: { flex: 1, padding: 12, justifyContent: 'center' },
  compactTitle:   { fontSize: 14, fontWeight: '600', color: COLORS.textPrimary, marginBottom: 4 },
});
