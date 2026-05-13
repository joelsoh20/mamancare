import React from 'react';
import { TouchableOpacity, View, Text, Image, StyleSheet } from 'react-native';
import { COLORS } from '../../constants';

interface RecipeCardProps {
  recipe: any;
  onPress: () => void;
}

export const RecipeCard: React.FC<RecipeCardProps> = ({ recipe, onPress }) => {
  const t = recipe.translation;
  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.88}>
      {recipe.photoUrl && <Image source={{ uri: recipe.photoUrl }} style={styles.image} />}
      <View style={styles.content}>
        <View style={styles.ageTag}>
          <Text style={styles.ageText}>🍼 {recipe.ageMinMonths}–{recipe.ageMaxMonths} mois</Text>
        </View>
        <Text style={styles.title} numberOfLines={2}>{t?.title}</Text>
        <Text style={styles.desc} numberOfLines={2}>{t?.description}</Text>
        <View style={styles.footer}>
          <Text style={styles.prepTime}>⏱ {t?.preparationTime}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff', borderRadius: 16, overflow: 'hidden', marginBottom: 16,
    shadowColor: '#2D1F2D', shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08, shadowRadius: 8, elevation: 3,
  },
  image:   { width: '100%', height: 160 },
  content: { padding: 14 },
  ageTag:  { alignSelf: 'flex-start', backgroundColor: COLORS.teal + '20', borderRadius: 10, paddingHorizontal: 8, paddingVertical: 3, marginBottom: 8 },
  ageText: { fontSize: 11, fontWeight: '700', color: COLORS.teal },
  title:   { fontSize: 16, fontWeight: '700', color: '#2D1F2D', marginBottom: 4 },
  desc:    { fontSize: 13, color: '#6B5570', lineHeight: 19, marginBottom: 10 },
  footer:  { flexDirection: 'row' },
  prepTime:{ fontSize: 12, color: '#A894A8' },
});
