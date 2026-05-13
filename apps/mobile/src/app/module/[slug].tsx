import React, { useRef, useEffect } from 'react';
import {
  View, Text, ScrollView, StyleSheet, TouchableOpacity,
  Animated, StatusBar, FlatList,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useQuery } from '@tanstack/react-query';
import { getModuleBySlug, getArticles } from '../../api';
import { ArticleCard } from '../../components/article/ArticleCard';
import { WeekCard } from '../../components/week/WeekCard';
import { MODULE_COLORS, MODULE_ICONS, COLORS } from '../../constants';

export default function ModuleDetailScreen() {
  const { slug } = useLocalSearchParams<{ slug: string }>();
  const router    = useRouter();
  const scrollY   = useRef(new Animated.Value(0)).current;
  const fadeAnim  = useRef(new Animated.Value(0)).current;

  const color = MODULE_COLORS[slug] || COLORS.primary;
  const icon  = MODULE_ICONS[slug]  || '📖';

  const { data: moduleData } = useQuery({
    queryKey: ['module', slug],
    queryFn: () => getModuleBySlug(slug),
    enabled: !!slug,
  });

  const { data: articlesData } = useQuery({
    queryKey: ['articles', slug],
    queryFn: () => getArticles({ limit: 30 }),
    enabled: !!slug,
  });

  useEffect(() => {
    Animated.timing(fadeAnim, { toValue: 1, duration: 600, useNativeDriver: true }).start();
  }, []);

  const headerHeight = scrollY.interpolate({ inputRange: [0, 120], outputRange: [200, 90], extrapolate: 'clamp' });
  const titleSize    = scrollY.interpolate({ inputRange: [0, 120], outputRange: [28, 20], extrapolate: 'clamp' });
  const headerOpacity= scrollY.interpolate({ inputRange: [0, 60], outputRange: [1, 0.9], extrapolate: 'clamp' });

  const isGrossesse  = slug === 'grossesse';
  const isNourrisson = slug === 'nourrisson';
  const isSante      = slug === 'sante';

  const MOCK_ARTICLES = MOCK_ARTICLES_MAP[slug] || [];

  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" />

      {/* Header animé */}
      <Animated.View style={{ height: headerHeight }}>
        <LinearGradient
          colors={[color, darkenColor(color)]}
          start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}
          style={StyleSheet.absoluteFill}
        >
          <View style={styles.headerCircle1} />
          <View style={styles.headerCircle2} />
        </LinearGradient>

        <SafeAreaView edges={['top']} style={styles.headerSafe}>
          <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
            <Text style={styles.backIcon}>‹</Text>
          </TouchableOpacity>

          <Animated.View style={[styles.headerContent, { opacity: headerOpacity }]}>
            <Text style={styles.headerEmoji}>{icon}</Text>
            <Animated.Text style={[styles.headerTitle, { fontSize: titleSize }]}>
              {moduleData?.translations?.[0]?.title ?? SLUG_TITLES[slug] ?? slug}
            </Animated.Text>
            <Animated.Text style={[styles.headerDesc, {
              opacity: scrollY.interpolate({ inputRange: [0, 80], outputRange: [1, 0], extrapolate: 'clamp' }),
            }]}>
              {moduleData?.translations?.[0]?.description ?? SLUG_DESCS[slug] ?? ''}
            </Animated.Text>
          </Animated.View>
        </SafeAreaView>
      </Animated.View>

      {/* Contenu */}
      <Animated.ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        onScroll={Animated.event([{ nativeEvent: { contentOffset: { y: scrollY } } }], { useNativeDriver: false })}
        scrollEventThrottle={16}
      >
        {/* Section spéciale Grossesse — semaines */}
        {isGrossesse && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Suivi semaine par semaine</Text>
            <Text style={styles.sectionSub}>Appuyez sur une semaine pour voir le développement de bébé</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.weekScroll}>
              {Array.from({ length: 42 }, (_, i) => i + 1).map(w => (
                <WeekCard
                  key={w}
                  weekNumber={w}
                  title={WEEK_TITLES[w] || `Semaine ${w}`}
                  isActive={w <= 12}
                  isCurrent={w === 8}
                  onPress={() => router.push(`/week/${w}`)}
                />
              ))}
            </ScrollView>

            {/* Trimestres */}
            <View style={styles.trimGrid}>
              {TRIMESTRES.map(t => (
                <TouchableOpacity key={t.num} style={[styles.trimCard, { borderLeftColor: t.color, borderLeftWidth: 4 }]}>
                  <Text style={styles.trimNum}>T{t.num}</Text>
                  <Text style={styles.trimRange}>{t.range}</Text>
                  <Text style={styles.trimDesc}>{t.desc}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        )}

        {/* Section spéciale Nourrisson — mois */}
        {isNourrisson && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Mois par mois</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              {Array.from({ length: 6 }, (_, i) => i + 1).map(m => (
                <TouchableOpacity
                  key={m}
                  style={[styles.monthChip, { backgroundColor: COLORS.teal + '20' }]}
                  onPress={() => router.push(`/milestone/${m}`)}
                >
                  <Text style={styles.monthNum}>{m}</Text>
                  <Text style={styles.monthLabel}>mois</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        )}

        {/* Articles */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            {isGrossesse ? 'Conseils & informations' : 'Articles'}
          </Text>

          <Animated.View style={{ opacity: fadeAnim }}>
            {MOCK_ARTICLES.map((article: any, i: number) => (
              <Animated.View key={article.id} style={{
                opacity: fadeAnim,
                transform: [{
                  translateX: fadeAnim.interpolate({ inputRange: [0,1], outputRange: [20*i, 0] }),
                }],
              }}>
                <ArticleCard
                  article={article}
                  onPress={() => router.push(`/article/${article.id}`)}
                />
              </Animated.View>
            ))}
          </Animated.View>
        </View>

        <View style={{ height: 32 }} />
      </Animated.ScrollView>
    </View>
  );
}

// ─── Helpers ─────────────────────────────────────────────────
function darkenColor(hex: string): string {
  const num = parseInt(hex.slice(1), 16);
  const r = Math.max(0, (num >> 16) - 40);
  const g = Math.max(0, ((num >> 8) & 0xff) - 40);
  const b = Math.max(0, (num & 0xff) - 40);
  return `#${r.toString(16).padStart(2,'0')}${g.toString(16).padStart(2,'0')}${b.toString(16).padStart(2,'0')}`;
}

// ─── Data statique de démo ───────────────────────────────────
const SLUG_TITLES: Record<string, string> = {
  fertilite: 'Fertilité', grossesse: 'Grossesse', naissance: 'Naissance',
  nourrisson: 'Nourrisson', nutrition: 'Nutrition bébé', sante: 'Santé & Vaccins',
};
const SLUG_DESCS: Record<string, string> = {
  fertilite: 'Cycle, ovulation et méthodes naturelles',
  grossesse: 'Suivez votre grossesse semaine par semaine',
  naissance: 'Préparation à l\'accouchement et post-partum',
  nourrisson: 'Les premiers 6 mois de vie de bébé',
  nutrition: 'Diversification et recettes de 6 à 24 mois',
  sante: 'Calendrier vaccinal et maladies courantes',
};
const WEEK_TITLES: Record<number, string> = {
  1:'Fécondation', 4:'Implantation', 8:'Organes', 12:'Fin T1',
  13:'2e trimestre', 20:'Mi-grossesse', 27:'3e trimestre', 37:'À terme',
};
const TRIMESTRES = [
  { num: 1, range: 'S1 – S12', color: '#E8707A', desc: 'Formation des organes' },
  { num: 2, range: 'S13 – S26', color: '#A78BCC', desc: 'Croissance rapide' },
  { num: 3, range: 'S27 – S42', color: '#2EC4B6', desc: 'Maturation finale' },
];
const MOCK_ARTICLES_MAP: Record<string, any[]> = {
  fertilite: [
    { id: 1, type: 'article', coverImageUrl: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400', readingTimeMin: 5, translation: { title: 'Comprendre votre cycle menstruel', summary: 'Les 4 phases du cycle et comment les identifier pour optimiser vos chances de conception.' } },
    { id: 2, type: 'article', coverImageUrl: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400', readingTimeMin: 7, translation: { title: 'Les méthodes naturelles de contraception', summary: 'Méthode Billings, température basale, symptothermique — guide complet.' } },
    { id: 3, type: 'article', coverImageUrl: 'https://images.unsplash.com/photo-1555252333-9f8e92e65df9?w=400', readingTimeMin: 8, translation: { title: 'Alimentation et fertilité', summary: 'Les nutriments essentiels pour préparer votre corps à la grossesse.' } },
  ],
  grossesse: [
    { id: 10, type: 'week', weekNumber: 8, coverImageUrl: 'https://images.unsplash.com/photo-1590650153855-d9e808231d41?w=400', readingTimeMin: 5, translation: { title: 'Semaine 8 de grossesse', summary: 'Le fœtus mesure environ 1,6 cm. Ses traits du visage commencent à se dessiner.' } },
    { id: 11, type: 'article', coverImageUrl: 'https://images.unsplash.com/photo-1609220136736-443140cffec6?w=400', readingTimeMin: 6, translation: { title: 'Nausées matinales : causes et remèdes', summary: 'Comment gérer les nausées du premier trimestre avec des solutions naturelles.' } },
    { id: 12, type: 'article', coverImageUrl: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=400', readingTimeMin: 4, translation: { title: 'La liste de la maternité', summary: 'Tout ce qu\'il faut préparer pour votre séjour à la maternité.' } },
  ],
  sante: [
    { id: 30, type: 'vaccine', coverImageUrl: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400', readingTimeMin: 4, translation: { title: 'Calendrier vaccinal 0–24 mois', summary: 'Le calendrier officiel des vaccinations obligatoires et recommandées.' } },
    { id: 31, type: 'article', coverImageUrl: 'https://images.unsplash.com/photo-1579154204601-01588f351e67?w=400', readingTimeMin: 5, translation: { title: 'Fièvre chez le nourrisson', summary: 'Quand s\'inquiéter et quand consulter un médecin en urgence.' } },
  ],
  nutrition: [
    { id: 40, type: 'recipe', coverImageUrl: 'https://images.unsplash.com/photo-1600289031464-74d374b64991?w=400', readingTimeMin: 10, translation: { title: 'Purée de carottes — 6 mois', summary: 'Riche en bêta-carotène, idéale pour débuter la diversification.' } },
    { id: 41, type: 'recipe', coverImageUrl: 'https://images.unsplash.com/photo-1547592180-85f173990554?w=400', readingTimeMin: 12, translation: { title: 'Compote pomme-banane — 6 mois', summary: 'Douce et naturellement sucrée, sans ajout de sucre.' } },
  ],
};

const styles = StyleSheet.create({
  root:   { flex: 1, backgroundColor: '#F9F4F4' },
  headerCircle1: { position: 'absolute', width: 200, height: 200, borderRadius: 100, backgroundColor: 'rgba(255,255,255,0.08)', top: -60, right: -50 },
  headerCircle2: { position: 'absolute', width: 100, height: 100, borderRadius: 50, backgroundColor: 'rgba(255,255,255,0.06)', bottom: 0, left: 40 },
  headerSafe:    { flex: 1, paddingHorizontal: 20 },
  backBtn:       { marginTop: 8, width: 36, height: 36, borderRadius: 18, backgroundColor: 'rgba(255,255,255,0.25)', justifyContent: 'center', alignItems: 'center' },
  backIcon:      { fontSize: 24, color: '#fff', fontWeight: '700', lineHeight: 28 },
  headerContent: { flex: 1, justifyContent: 'flex-end', paddingBottom: 16 },
  headerEmoji:   { fontSize: 36, marginBottom: 6 },
  headerTitle:   { fontWeight: '800', color: '#fff', marginBottom: 6 },
  headerDesc:    { fontSize: 13, color: 'rgba(255,255,255,0.8)', lineHeight: 20 },

  scroll:        { flex: 1 },
  scrollContent: { padding: 20 },

  section:       { marginBottom: 28 },
  sectionTitle:  { fontSize: 20, fontWeight: '800', color: '#2D1F2D', marginBottom: 6 },
  sectionSub:    { fontSize: 13, color: '#A894A8', marginBottom: 14 },

  weekScroll: { marginBottom: 16 },

  trimGrid: { flexDirection: 'row', gap: 10 },
  trimCard: {
    flex: 1, backgroundColor: '#fff', borderRadius: 14, padding: 12,
    shadowColor: '#2D1F2D', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.06, shadowRadius: 6, elevation: 2,
  },
  trimNum:   { fontSize: 18, fontWeight: '800', color: '#2D1F2D', marginBottom: 2 },
  trimRange: { fontSize: 11, color: '#A894A8', marginBottom: 4 },
  trimDesc:  { fontSize: 12, color: '#6B5570' },

  monthChip: {
    width: 64, height: 64, borderRadius: 20, justifyContent: 'center', alignItems: 'center',
    marginRight: 10,
  },
  monthNum:  { fontSize: 22, fontWeight: '800', color: '#2EC4B6' },
  monthLabel:{ fontSize: 11, color: '#1A9E92' },
});
