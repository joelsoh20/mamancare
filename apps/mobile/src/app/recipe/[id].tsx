import React from 'react';
import { View, Text, ScrollView, StyleSheet, Image, TouchableOpacity, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useQuery } from '@tanstack/react-query';
import { getRecipes } from '../../api';
import { COLORS } from '../../constants';

const MOCK_RECIPE = {
  id: 40,
  ageMinMonths: 6,
  ageMaxMonths: 12,
  photoUrl: 'https://images.unsplash.com/photo-1600289031464-74d374b64991?w=800',
  ingredients: [
    { name: 'Carottes', quantity: '200', unit: 'g' },
    { name: 'Eau', quantity: '100', unit: 'ml' },
    { name: 'Huile d\'olive', quantity: '1', unit: 'c. à café' },
  ],
  steps: [
    { order: 1, description: 'Éplucher et couper les carottes en petits morceaux.' },
    { order: 2, description: 'Cuire à la vapeur 15 minutes jusqu\'à ce qu\'elles soient tendres.' },
    { order: 3, description: 'Mixer finement avec un peu d\'eau de cuisson.' },
    { order: 4, description: 'Ajouter un filet d\'huile d\'olive et servir tiède.' },
  ],
  translation: {
    title: 'Purée de carottes',
    description: 'Riche en bêta-carotène, idéale pour débuter la diversification dès 6 mois.',
    preparationTime: '20 min',
    allergens: [],
  },
};

export default function RecipeScreen() {
  const { id }  = useLocalSearchParams<{ id: string }>();
  const router  = useRouter();

  const { data: recipes } = useQuery({
    queryKey: ['recipes'],
    queryFn: () => getRecipes(),
    placeholderData: [MOCK_RECIPE] as any,
  });

  const recipe = (recipes as any[])?.find((r: any) => r.id === Number(id)) ?? MOCK_RECIPE;
  const t = recipe.translation;

  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" />

      {recipe.photoUrl && (
        <Image source={{ uri: recipe.photoUrl }} style={styles.image} />
      )}

      <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
        <Text style={styles.backIcon}>‹</Text>
      </TouchableOpacity>

      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent}>
        <View style={styles.ageTag}>
          <Text style={styles.ageTagText}>🍼 {recipe.ageMinMonths}–{recipe.ageMaxMonths} mois</Text>
        </View>

        <Text style={styles.title}>{t?.title}</Text>
        <Text style={styles.desc}>{t?.description}</Text>

        <View style={styles.metaRow}>
          <View style={styles.metaChip}>
            <Text style={styles.metaText}>⏱ {t?.preparationTime}</Text>
          </View>
          {t?.allergens?.length === 0 && (
            <View style={[styles.metaChip, { backgroundColor: '#EAF3DE' }]}>
              <Text style={[styles.metaText, { color: '#3B6D11' }]}>✓ Sans allergènes</Text>
            </View>
          )}
        </View>

        <Text style={styles.sectionTitle}>🥕 Ingrédients</Text>
        <View style={styles.ingredientsList}>
          {(recipe.ingredients as any[]).map((ing: any, i: number) => (
            <View key={i} style={styles.ingredientRow}>
              <View style={styles.ingredientDot} />
              <Text style={styles.ingredientText}>
                {ing.quantity} {ing.unit} — {ing.name}
              </Text>
            </View>
          ))}
        </View>

        <Text style={styles.sectionTitle}>👩‍🍳 Préparation</Text>
        {(recipe.steps as any[]).map((step: any) => (
          <View key={step.order} style={styles.step}>
            <View style={styles.stepNum}>
              <Text style={styles.stepNumText}>{step.order}</Text>
            </View>
            <Text style={styles.stepText}>{step.description}</Text>
          </View>
        ))}

        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root:          { flex: 1, backgroundColor: '#F9F4F4' },
  image:         { width: '100%', height: 280 },
  backBtn: {
    position: 'absolute', top: 48, left: 20,
    backgroundColor: 'rgba(255,255,255,0.9)', width: 38, height: 38,
    borderRadius: 19, justifyContent: 'center', alignItems: 'center',
  },
  backIcon:      { fontSize: 24, color: '#2D1F2D', fontWeight: '700' },
  scroll:        { flex: 1 },
  scrollContent: {
    backgroundColor: '#F9F4F4', borderTopLeftRadius: 28,
    borderTopRightRadius: 28, marginTop: -28, padding: 24,
  },
  ageTag: {
    alignSelf: 'flex-start', backgroundColor: COLORS.teal + '22',
    borderRadius: 12, paddingHorizontal: 12, paddingVertical: 5, marginBottom: 12,
  },
  ageTagText:    { fontSize: 13, fontWeight: '700', color: COLORS.teal },
  title:         { fontSize: 26, fontWeight: '800', color: '#2D1F2D', marginBottom: 8 },
  desc:          { fontSize: 14, color: '#6B5570', lineHeight: 22, marginBottom: 16 },
  metaRow:       { flexDirection: 'row', gap: 10, marginBottom: 24 },
  metaChip:      { backgroundColor: '#EAE0EA', borderRadius: 12, paddingHorizontal: 12, paddingVertical: 6 },
  metaText:      { fontSize: 13, color: '#6B5570', fontWeight: '500' },
  sectionTitle:  { fontSize: 18, fontWeight: '700', color: '#2D1F2D', marginBottom: 14 },
  ingredientsList: { marginBottom: 24 },
  ingredientRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 10 },
  ingredientDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: COLORS.teal },
  ingredientText:{ fontSize: 14, color: '#3D2D3D' },
  step: {
    flexDirection: 'row', gap: 14, marginBottom: 16,
    backgroundColor: '#fff', borderRadius: 16, padding: 14,
    shadowColor: '#2D1F2D', shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06, shadowRadius: 6, elevation: 2,
  },
  stepNum: {
    width: 32, height: 32, borderRadius: 16,
    backgroundColor: COLORS.primary + '22', justifyContent: 'center', alignItems: 'center',
  },
  stepNumText:   { fontSize: 14, fontWeight: '800', color: COLORS.primary },
  stepText:      { flex: 1, fontSize: 14, color: '#3D2D3D', lineHeight: 22 },
});
