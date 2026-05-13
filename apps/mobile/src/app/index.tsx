import React, { useEffect, useRef } from 'react';
import {
  View, Text, ScrollView, StyleSheet,
  TouchableOpacity, Animated, StatusBar,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { MODULE_ICONS } from '../constants';

const QUICK_ACCESS = [
  { slug: 'grossesse',  label: 'Ma grossesse' },
  { slug: 'nourrisson', label: 'Mon bébé' },
  { slug: 'sante',      label: 'Vaccins' },
];

const TIPS = [
  'Prenez votre acide folique chaque matin',
  'Mangez 5 portions de légumes par jour',
  'Buvez 1,5 L d\'eau minimum par jour',
  '30 min de marche douce recommandées',
];

const MOCK_CATEGORIES = [
  { slug: 'fertilite',  title: 'Fertilité',      desc: 'Optimisez vos chances',    color: '#F4A261', icon: '🌱' },
  { slug: 'grossesse',  title: 'Grossesse',       desc: 'Semaine par semaine',       color: '#E8707A', icon: '🤰' },
  { slug: 'naissance',  title: 'Naissance',       desc: 'Préparez l\'accouchement', color: '#A78BCC', icon: '👶' },
  { slug: 'nourrisson', title: 'Nourrisson',      desc: '0 à 6 mois',               color: '#2EC4B6', icon: '🍼' },
  { slug: 'nutrition',  title: 'Nutrition bébé',  desc: '6 à 24 mois',              color: '#5BC36A', icon: '🥣' },
  { slug: 'sante',      title: 'Santé & Vaccins', desc: 'Calendrier vaccinal',       color: '#5B9BD5', icon: '💉' },
];

const STATS = [
  { num: '120+', label: 'Articles' },
  { num: '42',   label: 'Semaines' },
  { num: '50+',  label: 'Recettes' },
  { num: '2',    label: 'Langues' },
];

export default function HomeScreen() {
  const router    = useRouter();
  const fadeAnim  = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim,  { toValue: 1, duration: 700, useNativeDriver: true }),
      Animated.timing(slideAnim, { toValue: 0, duration: 700, useNativeDriver: true }),
    ]).start();
  }, []);

  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" />

      <LinearGradient colors={['#E8707A', '#C04E59', '#A73848']} style={styles.hero}>
        <View style={[styles.circle, { width: 200, height: 200, top: -80, right: -60 }]} />
        <View style={[styles.circle, { width: 120, height: 120, top: 60, right: -30 }]} />

        <SafeAreaView edges={['top']}>
          <Animated.View style={{ opacity: fadeAnim, transform: [{ translateY: slideAnim }] }}>
            <View style={styles.heroHeader}>
              <View>
                <Text style={styles.heroGreeting}>Bonjour 👋</Text>
                <Text style={styles.heroTitle}>Santé Maman{'\n'}& Bébé</Text>
              </View>
            </View>
            <Text style={styles.heroSub}>Votre guide de la fertilité jusqu'aux 2 ans de bébé</Text>

            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginTop: 16 }}>
              {QUICK_ACCESS.map(item => (
                <TouchableOpacity
                  key={item.slug}
                  style={styles.quickChip}
                  onPress={() => router.push(`/module/${item.slug}` as any)}
                >
                  <Text style={{ fontSize: 16 }}>{MODULE_ICONS[item.slug]}</Text>
                  <Text style={styles.quickLabel}>{item.label}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </Animated.View>
        </SafeAreaView>
      </LinearGradient>

      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent}>

        {/* Conseil du jour */}
        <LinearGradient colors={['#FFF5E6', '#FFF0DC']} style={styles.tipCard}>
          <Text style={styles.tipTitle}>✨ Conseil du jour</Text>
          <Text style={styles.tipText}>{TIPS[new Date().getDay() % TIPS.length]}</Text>
        </LinearGradient>

        {/* Modules */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Modules</Text>
          <TouchableOpacity onPress={() => router.push('/modules' as any)}>
            <Text style={styles.seeAll}>Voir tout →</Text>
          </TouchableOpacity>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 28 }}>
          {MOCK_CATEGORIES.map(cat => (
            <TouchableOpacity
              key={cat.slug}
              style={[styles.moduleCard, { borderTopColor: cat.color, borderTopWidth: 4 }]}
              onPress={() => router.push(`/module/${cat.slug}` as any)}
            >
              <Text style={{ fontSize: 32, marginBottom: 8 }}>{cat.icon}</Text>
              <Text style={styles.moduleTitle}>{cat.title}</Text>
              <Text style={styles.moduleDesc}>{cat.desc}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Stats */}
        <View style={styles.statsRow}>
          {STATS.map(s => (
            <View key={s.label} style={styles.statCard}>
              <Text style={styles.statNum}>{s.num}</Text>
              <Text style={styles.statLabel}>{s.label}</Text>
            </View>
          ))}
        </View>

        <View style={{ height: 32 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root:         { flex: 1, backgroundColor: '#F9F4F4' },
  hero:         { paddingBottom: 24, paddingHorizontal: 20, overflow: 'hidden' },
  circle:       { position: 'absolute', borderRadius: 999, backgroundColor: 'rgba(255,255,255,0.08)' },
  heroHeader:   { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginTop: 8 },
  heroGreeting: { fontSize: 14, color: 'rgba(255,255,255,0.8)', marginBottom: 4 },
  heroTitle:    { fontSize: 28, fontWeight: '800', color: '#fff', lineHeight: 34 },
  heroSub:      { fontSize: 13, color: 'rgba(255,255,255,0.75)', marginTop: 8 },
  quickChip:    { flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: 20, paddingHorizontal: 14, paddingVertical: 8, marginRight: 10 },
  quickLabel:   { fontSize: 13, color: '#fff', fontWeight: '600' },
  scroll:        { flex: 1 },
  scrollContent: { paddingHorizontal: 20, paddingTop: 20 },
  tipCard:      { borderRadius: 20, padding: 18, marginBottom: 24 },
  tipTitle:     { fontSize: 13, fontWeight: '700', color: '#D07832', marginBottom: 6 },
  tipText:      { fontSize: 15, color: '#7B4A10', lineHeight: 22 },
  sectionHeader:{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 },
  sectionTitle: { fontSize: 20, fontWeight: '800', color: '#2D1F2D' },
  seeAll:       { fontSize: 13, color: '#E8707A', fontWeight: '600' },
  moduleCard:   { width: 150, backgroundColor: '#fff', borderRadius: 16, padding: 16, marginRight: 12, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.07, shadowRadius: 8, elevation: 3 },
  moduleTitle:  { fontSize: 14, fontWeight: '700', color: '#2D1F2D', marginBottom: 4 },
  moduleDesc:   { fontSize: 12, color: '#6B5570' },
  statsRow:     { flexDirection: 'row', gap: 10 },
  statCard:     { flex: 1, backgroundColor: '#fff', borderRadius: 16, padding: 14, alignItems: 'center', elevation: 2 },
  statNum:      { fontSize: 22, fontWeight: '800', color: '#E8707A' },
  statLabel:    { fontSize: 11, color: '#A894A8', marginTop: 2 },
});