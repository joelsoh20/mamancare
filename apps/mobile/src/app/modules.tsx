import React, { useRef, useEffect } from 'react';
import {
  View, Text, ScrollView, StyleSheet, TouchableOpacity,
  Animated, StatusBar, Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { useQuery } from '@tanstack/react-query';
import { getCategories } from '../api';
import { COLORS, MODULE_COLORS, MODULE_ICONS } from '../constants';

const { width } = Dimensions.get('window');
const CARD_W = (width - 52) / 2;

const MOCK_MODULES = [
  {
    slug: 'fertilite',
    translation: { title: 'Fertilité', description: 'Cycle, ovulation et méthodes naturelles pour concevoir' },
    articleCount: 8,
  },
  {
    slug: 'grossesse',
    translation: { title: 'Grossesse', description: 'Suivez votre grossesse semaine par semaine' },
    articleCount: 42,
  },
  {
    slug: 'naissance',
    translation: { title: 'Naissance', description: 'Préparation à l\'accouchement et post-partum' },
    articleCount: 12,
  },
  {
    slug: 'nourrisson',
    translation: { title: 'Nourrisson', description: 'Les premiers 6 mois de vie de bébé' },
    articleCount: 20,
  },
  {
    slug: 'nutrition',
    translation: { title: 'Nutrition bébé', description: 'Diversification et recettes de 6 à 24 mois' },
    articleCount: 50,
  },
  {
    slug: 'sante',
    translation: { title: 'Santé & Vaccins', description: 'Calendrier vaccinal et maladies courantes' },
    articleCount: 15,
  },
];

export default function ModulesScreen() {
  const router   = useRouter();
  const fadeAnim = useRef(new Animated.Value(0)).current;

  const { data: categories } = useQuery({
    queryKey: ['categories'],
    queryFn: getCategories,
  });

  useEffect(() => {
    Animated.timing(fadeAnim, { toValue: 1, duration: 500, useNativeDriver: true }).start();
  }, []);

  const modules = MOCK_MODULES;

  return (
    <View style={styles.root}>
      <StatusBar barStyle="dark-content" />

      {/* Header */}
      <SafeAreaView edges={['top']} style={styles.header}>
        <View style={styles.headerContent}>
          <View>
            <Text style={styles.headerSub}>Explorez</Text>
            <Text style={styles.headerTitle}>Tous les modules</Text>
          </View>
          <View style={styles.headerBadge}>
            <Text style={styles.headerBadgeText}>6</Text>
          </View>
        </View>

        {/* Barre de progression globale */}
        <View style={styles.progressBar}>
          <View style={styles.progressFill} />
        </View>
        <Text style={styles.progressLabel}>Votre parcours de A à Z</Text>
      </SafeAreaView>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Module vedette — Grossesse */}
        <TouchableOpacity
          style={styles.featuredCard}
          onPress={() => router.push('/module/grossesse')}
          activeOpacity={0.92}
        >
          <LinearGradient
            colors={['#E8707A', '#C04E59']}
            start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}
            style={styles.featuredGradient}
          >
            <View style={styles.featuredCircle1} />
            <View style={styles.featuredCircle2} />

            <View style={styles.featuredTag}>
              <Text style={styles.featuredTagText}>⭐ Le plus consulté</Text>
            </View>

            <Text style={styles.featuredIcon}>🤰</Text>
            <Text style={styles.featuredTitle}>Grossesse</Text>
            <Text style={styles.featuredDesc}>42 semaines de suivi détaillé — développement de bébé, votre corps, conseils médicaux</Text>

            <View style={styles.featuredFooter}>
              <View style={styles.featuredStat}>
                <Text style={styles.featuredStatNum}>42</Text>
                <Text style={styles.featuredStatLabel}>semaines</Text>
              </View>
              <View style={styles.featuredStat}>
                <Text style={styles.featuredStatNum}>3</Text>
                <Text style={styles.featuredStatLabel}>trimestres</Text>
              </View>
              <View style={styles.featuredStat}>
                <Text style={styles.featuredStatNum}>FR/EN</Text>
                <Text style={styles.featuredStatLabel}>langues</Text>
              </View>
              <View style={styles.featuredBtn}>
                <Text style={styles.featuredBtnText}>Explorer →</Text>
              </View>
            </View>
          </LinearGradient>
        </TouchableOpacity>

        {/* Grille des modules */}
        <Text style={styles.gridTitle}>Tous les modules</Text>
        <View style={styles.grid}>
          {modules.map((mod, i) => {
            const color = MODULE_COLORS[mod.slug] || COLORS.primary;
            const icon  = MODULE_ICONS[mod.slug]  || '📖';
            return (
              <Animated.View
                key={mod.slug}
                style={{
                  opacity: fadeAnim,
                  transform: [{
                    translateY: fadeAnim.interpolate({
                      inputRange: [0, 1],
                      outputRange: [20, 0],
                    }),
                  }],
                }}
              >
                <TouchableOpacity
                  style={[styles.gridCard, { borderTopColor: color, borderTopWidth: 3 }]}
                  onPress={() => router.push(`/module/${mod.slug}`)}
                  activeOpacity={0.88}
                >
                  {/* Icon */}
                  <View style={[styles.gridIconWrap, { backgroundColor: color + '18' }]}>
                    <Text style={styles.gridIcon}>{icon}</Text>
                  </View>

                  <Text style={styles.gridTitle2}>{mod.translation.title}</Text>
                  <Text style={styles.gridDesc} numberOfLines={3}>
                    {mod.translation.description}
                  </Text>

                  <View style={styles.gridFooter}>
                    <View style={[styles.gridBadge, { backgroundColor: color + '20' }]}>
                      <Text style={[styles.gridBadgeText, { color }]}>
                        {mod.articleCount}+ articles
                      </Text>
                    </View>
                  </View>
                </TouchableOpacity>
              </Animated.View>
            );
          })}
        </View>

        <View style={{ height: 32 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root:   { flex: 1, backgroundColor: '#F9F4F4' },

  header: { backgroundColor: '#fff', paddingHorizontal: 20, paddingBottom: 16 },
  headerContent: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 14 },
  headerSub:    { fontSize: 13, color: '#A894A8', fontWeight: '500' },
  headerTitle:  { fontSize: 26, fontWeight: '800', color: '#2D1F2D' },
  headerBadge:  {
    width: 36, height: 36, borderRadius: 18,
    backgroundColor: '#F5A0A822', justifyContent: 'center', alignItems: 'center',
  },
  headerBadgeText: { fontSize: 15, fontWeight: '800', color: '#E8707A' },

  progressBar: {
    height: 4, backgroundColor: '#EAE0EA', borderRadius: 2, marginBottom: 6,
  },
  progressFill: {
    width: '100%', height: 4, borderRadius: 2,
    backgroundColor: '#E8707A',
  },
  progressLabel: { fontSize: 11, color: '#A894A8' },

  scroll:        { flex: 1 },
  scrollContent: { padding: 20 },

  // Featured card
  featuredCard: {
    borderRadius: 24, overflow: 'hidden', marginBottom: 28,
    shadowColor: '#E8707A', shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3, shadowRadius: 20, elevation: 10,
  },
  featuredGradient: { padding: 22, overflow: 'hidden' },
  featuredCircle1: {
    position: 'absolute', width: 160, height: 160, borderRadius: 80,
    backgroundColor: 'rgba(255,255,255,0.08)', top: -40, right: -40,
  },
  featuredCircle2: {
    position: 'absolute', width: 80, height: 80, borderRadius: 40,
    backgroundColor: 'rgba(255,255,255,0.06)', bottom: 10, left: -20,
  },
  featuredTag: {
    alignSelf: 'flex-start', backgroundColor: 'rgba(255,255,255,0.25)',
    borderRadius: 12, paddingHorizontal: 10, paddingVertical: 4, marginBottom: 14,
  },
  featuredTagText: { fontSize: 12, color: '#fff', fontWeight: '700' },
  featuredIcon:    { fontSize: 40, marginBottom: 8 },
  featuredTitle:   { fontSize: 28, fontWeight: '800', color: '#fff', marginBottom: 8 },
  featuredDesc:    { fontSize: 14, color: 'rgba(255,255,255,0.85)', lineHeight: 22, marginBottom: 20 },
  featuredFooter:  { flexDirection: 'row', alignItems: 'center', gap: 16 },
  featuredStat:    { alignItems: 'center' },
  featuredStatNum: { fontSize: 18, fontWeight: '800', color: '#fff' },
  featuredStatLabel: { fontSize: 11, color: 'rgba(255,255,255,0.7)', marginTop: 2 },
  featuredBtn: {
    marginLeft: 'auto', backgroundColor: 'rgba(255,255,255,0.25)',
    borderRadius: 16, paddingHorizontal: 16, paddingVertical: 8,
  },
  featuredBtnText: { fontSize: 14, color: '#fff', fontWeight: '700' },

  gridTitle: { fontSize: 20, fontWeight: '800', color: '#2D1F2D', marginBottom: 14 },

  // Grid
  grid:     { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  gridCard: {
    width: CARD_W, backgroundColor: '#fff', borderRadius: 20,
    padding: 16, overflow: 'hidden',
    shadowColor: '#2D1F2D', shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07, shadowRadius: 8, elevation: 3,
  },
  gridIconWrap: { width: 52, height: 52, borderRadius: 16, justifyContent: 'center', alignItems: 'center', marginBottom: 12 },
  gridIcon:     { fontSize: 26 },
  gridTitle2:   { fontSize: 15, fontWeight: '700', color: '#2D1F2D', marginBottom: 6 },
  gridDesc:     { fontSize: 12, color: '#6B5570', lineHeight: 18, flex: 1, marginBottom: 12 },
  gridFooter:   { },
  gridBadge:    { alignSelf: 'flex-start', borderRadius: 10, paddingHorizontal: 8, paddingVertical: 3 },
  gridBadgeText:{ fontSize: 11, fontWeight: '600' },
  gridTitle2_text: { fontSize: 20, fontWeight: '800', color: '#2D1F2D', marginBottom: 14 },
});
