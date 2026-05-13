import React from 'react';
import { TouchableOpacity, View, Text, ImageBackground, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS, MODULE_COLORS, MODULE_ICONS } from '../../constants';

interface ModuleCardProps {
  slug: string;
  title: string;
  description: string;
  coverImageUrl?: string;
  articleCount?: number;
  onPress: () => void;
  size?: 'large' | 'small';
}

export const ModuleCard: React.FC<ModuleCardProps> = ({
  slug, title, description, coverImageUrl, articleCount, onPress, size = 'large',
}) => {
  const color = MODULE_COLORS[slug] || COLORS.primary;
  const icon  = MODULE_ICONS[slug] || '📖';

  if (size === 'large') {
    return (
      <TouchableOpacity onPress={onPress} style={styles.largeCard} activeOpacity={0.92}>
        {coverImageUrl ? (
          <ImageBackground source={{ uri: coverImageUrl }} style={styles.largeBg} imageStyle={styles.largeBgImage}>
            <LinearGradient colors={['transparent', 'rgba(0,0,0,0.75)']} style={styles.gradient}>
              <View style={styles.largeIconWrap}>
                <Text style={styles.largeIcon}>{icon}</Text>
              </View>
              <Text style={styles.largeTitle}>{title}</Text>
              <Text style={styles.largeDesc} numberOfLines={2}>{description}</Text>
              {articleCount !== undefined && (
                <View style={[styles.badge, { backgroundColor: color }]}>
                  <Text style={styles.badgeText}>{articleCount} articles</Text>
                </View>
              )}
            </LinearGradient>
          </ImageBackground>
        ) : (
          <LinearGradient colors={[color + 'CC', color]} style={styles.largeBg}>
            <View style={styles.largeIconWrap}>
              <Text style={styles.largeIcon}>{icon}</Text>
            </View>
            <Text style={styles.largeTitle}>{title}</Text>
            <Text style={styles.largeDesc} numberOfLines={2}>{description}</Text>
          </LinearGradient>
        )}
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity onPress={onPress} style={styles.smallCard} activeOpacity={0.88}>
      <View style={[styles.smallIconWrap, { backgroundColor: color + '22' }]}>
        <Text style={styles.smallIcon}>{icon}</Text>
      </View>
      <Text style={styles.smallTitle} numberOfLines={2}>{title}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  // Large card
  largeCard: {
    width: 260, height: 180, borderRadius: 20, overflow: 'hidden',
    marginRight: 14,
    shadowColor: '#000', shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15, shadowRadius: 12, elevation: 6,
  },
  largeBg:      { flex: 1 },
  largeBgImage: { borderRadius: 20 },
  gradient: {
    flex: 1, justifyContent: 'flex-end', padding: 16,
  },
  largeIconWrap: {
    position: 'absolute', top: 14, left: 14,
    backgroundColor: 'rgba(255,255,255,0.25)',
    borderRadius: 12, padding: 8,
  },
  largeIcon:  { fontSize: 24 },
  largeTitle: { fontSize: 18, fontWeight: '700', color: '#fff', marginBottom: 4 },
  largeDesc:  { fontSize: 12, color: 'rgba(255,255,255,0.85)', marginBottom: 8 },
  badge: {
    alignSelf: 'flex-start', paddingHorizontal: 10, paddingVertical: 4,
    borderRadius: 20,
  },
  badgeText: { fontSize: 11, color: '#fff', fontWeight: '600' },

  // Small card
  smallCard: {
    width: 90, alignItems: 'center', marginRight: 12,
  },
  smallIconWrap: {
    width: 64, height: 64, borderRadius: 20,
    justifyContent: 'center', alignItems: 'center', marginBottom: 8,
  },
  smallIcon:  { fontSize: 28 },
  smallTitle: { fontSize: 12, fontWeight: '600', color: COLORS.textPrimary, textAlign: 'center' },
});
