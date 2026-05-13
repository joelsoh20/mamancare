import React, { useRef, useEffect, useState } from 'react';
import {
  View, Text, ScrollView, StyleSheet, TouchableOpacity,
  Animated, StatusBar, Dimensions, Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useQuery } from '@tanstack/react-query';
import { getWeek } from '../../api';
import { COLORS } from '../../constants';

const { width } = Dimensions.get('window');

// Tailles de bébé comparées à des fruits/légumes
const BABY_SIZES: Record<number, { fruit: string; size: string; weight: string; emoji: string }> = {
  4:  { fruit: 'un grain de pavot', size: '0,4 cm', weight: '< 1 g',  emoji: '🫐' },
  5:  { fruit: 'un sésame',         size: '0,5 cm', weight: '< 1 g',  emoji: '🌱' },
  6:  { fruit: 'une lentille',      size: '0,6 cm', weight: '< 1 g',  emoji: '🫘' },
  7:  { fruit: 'un myrtille',       size: '1 cm',   weight: '< 1 g',  emoji: '🫐' },
  8:  { fruit: 'une framboise',     size: '1,6 cm', weight: '1 g',    emoji: '🍓' },
  9:  { fruit: 'une cerise',        size: '2,3 cm', weight: '2 g',    emoji: '🍒' },
  10: { fruit: 'une fraise',        size: '3,1 cm', weight: '4 g',    emoji: '🍓' },
  11: { fruit: 'un citron vert',    size: '4,1 cm', weight: '7 g',    emoji: '🍈' },
  12: { fruit: 'un citron',         size: '5,4 cm', weight: '14 g',   emoji: '🍋' },
  13: { fruit: 'une pêche',         size: '7,4 cm', weight: '23 g',   emoji: '🍑' },
  14: { fruit: 'un kiwi',           size: '8,7 cm', weight: '43 g',   emoji: '🥝' },
  16: { fruit: 'une poire',         size: '11,6 cm',weight: '100 g',  emoji: '🍐' },
  20: { fruit: 'une mangue',        size: '16,4 cm',weight: '300 g',  emoji: '🥭' },
  24: { fruit: 'un maïs',           size: '30 cm',  weight: '600 g',  emoji: '🌽' },
  28: { fruit: 'une aubergine',     size: '37 cm',  weight: '1 kg',   emoji: '🍆' },
  32: { fruit: 'un ananas',         size: '42 cm',  weight: '1,7 kg', emoji: '🍍' },
  36: { fruit: 'un melon',          size: '47 cm',  weight: '2,6 kg', emoji: '🍈' },
  40: { fruit: 'une pastèque',      size: '51 cm',  weight: '3,4 kg', emoji: '🍉' },
};

function getBabySize(week: number) {
  const keys = Object.keys(BABY_SIZES).map(Number).sort((a, b) => a - b);
  let best = keys[0];
  for (const k of keys) { if (k <= week) best = k; }
  return BABY_SIZES[best];
}

// Sections de contenu par semaine
const WEEK_CONTENT: Record<number, { yourBody: string[]; babyDev: string[]; advice: string[]; medical?: string }> = {
  8: {
    yourBody: [
      'Les nausées matinales sont souvent à leur pic cette semaine.',
      'Vos seins sont peut-être sensibles et plus gros.',
      'Vous pouvez ressentir une fatigue intense — c\'est normal !',
      'L\'utérus grossit mais n\'est pas encore visible.',
    ],
    babyDev: [
      'Tous les organes principaux sont en cours de formation.',
      'Les bras et les jambes sont bien visibles.',
      'Les doigts et orteils commencent à se former.',
      'Le cœur bat à 150-170 battements par minute.',
      'Le visage prend forme : yeux, nez, bouche distincts.',
    ],
    advice: [
      'Prenez de l\'acide folique 400 µg par jour.',
      'Évitez l\'alcool, le tabac et les médicaments non prescrits.',
      'Mangez des petits repas fréquents si vous avez des nausées.',
      'Reposez-vous autant que possible.',
    ],
    medical: 'Programmez votre 1ère consultation prénatale avant la 10e semaine.',
  },
  12: {
    yourBody: [
      'Les nausées commencent généralement à diminuer.',
      'La fatigue du 1er trimestre s\'allège souvent.',
      'Le ventre commence à pointer légèrement.',
      'Risque de fausse couche significativement réduit.',
    ],
    babyDev: [
      'Tous les organes sont formés, ils vont maintenant mûrir.',
      'Les ongles poussent sur les doigts et orteils.',
      'Bébé peut sucer son pouce et déglutir.',
      'Les cordes vocales se développent.',
      'Les organes génitaux commencent à se former.',
    ],
    advice: [
      'C\'est souvent le moment d\'annoncer la grossesse.',
      'Commencez des exercices doux adaptés à la grossesse.',
      'Pensez à l\'habillement : sous-vêtements de maternité.',
      'Préparez vos démarches administratives (assurance maladie).',
    ],
    medical: 'Échographie du 1er trimestre obligatoire entre S11 et S13+6.',
  },
};

function getWeekContent(week: number) {
  const keys = Object.keys(WEEK_CONTENT).map(Number).sort((a, b) => a - b);
  let best = keys[0];
  for (const k of keys) { if (k <= week) best = k; }
  return WEEK_CONTENT[best];
}

const TRIMESTER_COLORS = {
  1: '#E8707A',
  2: '#A78BCC',
  3: '#2EC4B6',
} as const;

export default function WeekScreen() {
  const { number } = useLocalSearchParams<{ number: string }>();
  const router     = useRouter();
  const weekNum    = parseInt(number ?? '8', 10);
  const scrollY    = useRef(new Animated.Value(0)).current;
  const [activeTab, setActiveTab] = useState<'bebe' | 'toi' | 'conseils'>('bebe');

  const trimester = weekNum <= 12 ? 1 : weekNum <= 26 ? 2 : 3;
  const color     = TRIMESTER_COLORS[trimester];
  const babySize  = getBabySize(weekNum);
  const content   = getWeekContent(weekNum);

  const { data: weekData } = useQuery({
    queryKey: ['week', weekNum],
    queryFn: () => getWeek(weekNum),
    enabled: !!weekNum,
  });

  // Animation
  const fadeAnim = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    fadeAnim.setValue(0);
    Animated.timing(fadeAnim, { toValue: 1, duration: 400, useNativeDriver: true }).start();
  }, [weekNum]);

  const headerShrink = scrollY.interpolate({ inputRange: [0, 160], outputRange: [240, 100], extrapolate: 'clamp' });

  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" />

      {/* Header dynamique */}
      <Animated.View style={[styles.header, { height: headerShrink }]}>
        <LinearGradient
          colors={[color, darken(color, 40)]}
          start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}
          style={StyleSheet.absoluteFill}
        >
          {/* Déco */}
          <View style={[styles.decoCircle, { width: 180, height: 180, top: -60, right: -50 }]} />
          <View style={[styles.decoCircle, { width: 80,  height: 80,  bottom: 20, left: 30 }]} />
        </LinearGradient>

        <SafeAreaView edges={['top']} style={styles.headerSafe}>
          {/* Boutons nav */}
          <View style={styles.navRow}>
            <TouchableOpacity style={styles.navBtn} onPress={() => router.back()}>
              <Text style={styles.navBtnText}>‹</Text>
            </TouchableOpacity>
            <View style={styles.weekPicker}>
              <TouchableOpacity
                onPress={() => weekNum > 1 && router.replace(`/week/${weekNum - 1}`)}
                disabled={weekNum <= 1}
              >
                <Text style={[styles.weekPickerArrow, weekNum <= 1 && styles.weekPickerArrowDis]}>‹</Text>
              </TouchableOpacity>
              <View style={styles.weekNumWrap}>
                <Text style={styles.weekNumLabel}>Semaine</Text>
                <Text style={styles.weekNum}>{weekNum}</Text>
              </View>
              <TouchableOpacity
                onPress={() => weekNum < 42 && router.replace(`/week/${weekNum + 1}`)}
                disabled={weekNum >= 42}
              >
                <Text style={[styles.weekPickerArrow, weekNum >= 42 && styles.weekPickerArrowDis]}>›</Text>
              </TouchableOpacity>
            </View>
            <View style={{ width: 38 }} />
          </View>

          {/* Baby size hero */}
          <Animated.View style={[styles.heroContent, {
            opacity: scrollY.interpolate({ inputRange: [0, 120], outputRange: [1, 0], extrapolate: 'clamp' }),
          }]}>
            <View style={styles.fruitWrap}>
              <Text style={styles.fruitEmoji}>{babySize.emoji}</Text>
            </View>
            <View>
              <Text style={styles.fruitTitle}>Taille de bébé</Text>
              <Text style={styles.fruitSize}>{babySize.size}</Text>
              <Text style={styles.fruitName}>comme {babySize.fruit}</Text>
              <Text style={styles.fruitWeight}>• {babySize.weight}</Text>
            </View>
          </Animated.View>
        </SafeAreaView>
      </Animated.View>

      {/* Indicateur de progrès (S1→S42) */}
      <View style={styles.progressWrap}>
        <View style={styles.progressTrack}>
          <Animated.View style={[styles.progressBar, {
            width: `${(weekNum / 42) * 100}%`,
            backgroundColor: color,
          }]} />
        </View>
        <Text style={styles.progressLabel}>T{trimester} — {weekNum}/42 semaines</Text>
      </View>

      {/* Tabs */}
      <View style={styles.tabs}>
        {(['bebe', 'toi', 'conseils'] as const).map(tab => (
          <TouchableOpacity
            key={tab}
            style={[styles.tab, activeTab === tab && { borderBottomColor: color, borderBottomWidth: 3 }]}
            onPress={() => setActiveTab(tab)}
          >
            <Text style={[styles.tabText, activeTab === tab && { color, fontWeight: '700' }]}>
              {tab === 'bebe' ? '👶 Bébé' : tab === 'toi' ? '🤰 Toi' : '💡 Conseils'}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Contenu tab */}
      <Animated.ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        onScroll={Animated.event([{ nativeEvent: { contentOffset: { y: scrollY } } }], { useNativeDriver: false })}
        scrollEventThrottle={16}
      >
        <Animated.View style={{ opacity: fadeAnim }}>

          {activeTab === 'bebe' && (
            <View>
              {/* Développement bébé */}
              <View style={styles.card}>
                <Text style={styles.cardTitle}>🧬 Développement cette semaine</Text>
                {content.babyDev.map((item, i) => (
                  <View key={i} style={styles.listItem}>
                    <View style={[styles.dot, { backgroundColor: color }]} />
                    <Text style={styles.listText}>{item}</Text>
                  </View>
                ))}
              </View>

              {/* Comparaison taille */}
              <LinearGradient
                colors={[color + '15', color + '08']}
                style={styles.sizeCard}
              >
                <Text style={styles.sizeCardEmoji}>{babySize.emoji}</Text>
                <View>
                  <Text style={styles.sizeCardTitle}>Comparable à {babySize.fruit}</Text>
                  <Text style={styles.sizeCardSub}>{babySize.size} • {babySize.weight}</Text>
                </View>
              </LinearGradient>
            </View>
          )}

          {activeTab === 'toi' && (
            <View>
              <View style={styles.card}>
                <Text style={styles.cardTitle}>💫 Votre corps cette semaine</Text>
                {content.yourBody.map((item, i) => (
                  <View key={i} style={styles.listItem}>
                    <View style={[styles.dot, { backgroundColor: COLORS.lavender }]} />
                    <Text style={styles.listText}>{item}</Text>
                  </View>
                ))}
              </View>

              {/* Trimestre info */}
              <View style={[styles.trimCard, { borderLeftColor: color }]}>
                <Text style={styles.trimCardTitle}>Trimestre {trimester}</Text>
                <Text style={styles.trimCardText}>
                  {trimester === 1 ? 'Formation de tous les organes — période la plus délicate.' :
                   trimester === 2 ? 'Croissance rapide et mouvements de bébé perceptibles.' :
                   'Maturation finale — bébé se prépare à naître.'}
                </Text>
              </View>
            </View>
          )}

          {activeTab === 'conseils' && (
            <View>
              <View style={styles.card}>
                <Text style={styles.cardTitle}>✅ Conseils pratiques</Text>
                {content.advice.map((item, i) => (
                  <View key={i} style={styles.checkItem}>
                    <View style={[styles.checkCircle, { borderColor: color }]}>
                      <View style={[styles.checkDot, { backgroundColor: color }]} />
                    </View>
                    <Text style={styles.listText}>{item}</Text>
                  </View>
                ))}
              </View>

              {content.medical && (
                <View style={styles.medicalCard}>
                  <Text style={styles.medicalIcon}>🏥</Text>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.medicalTitle}>Suivi médical</Text>
                    <Text style={styles.medicalText}>{content.medical}</Text>
                  </View>
                </View>
              )}
            </View>
          )}

          {/* Navigation semaines bas */}
          <View style={styles.bottomNav}>
            <TouchableOpacity
              style={[styles.bottomNavBtn, styles.bottomNavBtnPrev]}
              onPress={() => weekNum > 1 && router.replace(`/week/${weekNum - 1}`)}
              disabled={weekNum <= 1}
            >
              <Text style={styles.bottomNavIcon}>‹</Text>
              {weekNum > 1 && <Text style={styles.bottomNavText}>Semaine {weekNum - 1}</Text>}
            </TouchableOpacity>

            <View style={styles.bottomNavCenter}>
              <Text style={styles.bottomNavWeekNum}>{weekNum}</Text>
              <Text style={styles.bottomNavWeekLabel}>/ 42</Text>
            </View>

            <TouchableOpacity
              style={[styles.bottomNavBtn, styles.bottomNavBtnNext, { backgroundColor: color }]}
              onPress={() => weekNum < 42 && router.replace(`/week/${weekNum + 1}`)}
              disabled={weekNum >= 42}
            >
              {weekNum < 42 && <Text style={[styles.bottomNavText, { color: '#fff' }]}>Semaine {weekNum + 1}</Text>}
              <Text style={[styles.bottomNavIcon, { color: '#fff' }]}>›</Text>
            </TouchableOpacity>
          </View>

        </Animated.View>
        <View style={{ height: 32 }} />
      </Animated.ScrollView>
    </View>
  );
}

function darken(hex: string, amount = 30): string {
  const n = parseInt(hex.replace('#', ''), 16);
  const r = Math.max(0, (n >> 16) - amount);
  const g = Math.max(0, ((n >> 8) & 0xff) - amount);
  const b = Math.max(0, (n & 0xff) - amount);
  return `#${r.toString(16).padStart(2,'0')}${g.toString(16).padStart(2,'0')}${b.toString(16).padStart(2,'0')}`;
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#F9F4F4' },

  // Header
  header:     { overflow: 'hidden' },
  decoCircle: { position: 'absolute', borderRadius: 999, backgroundColor: 'rgba(255,255,255,0.1)' },
  headerSafe: { flex: 1, paddingHorizontal: 20 },

  navRow:          { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 4 },
  navBtn:          { width: 38, height: 38, borderRadius: 19, backgroundColor: 'rgba(255,255,255,0.25)', justifyContent: 'center', alignItems: 'center' },
  navBtnText:      { fontSize: 24, color: '#fff', fontWeight: '700', lineHeight: 30 },
  weekPicker:      { flexDirection: 'row', alignItems: 'center', gap: 16 },
  weekPickerArrow: { fontSize: 26, color: 'rgba(255,255,255,0.9)', fontWeight: '700', paddingHorizontal: 4 },
  weekPickerArrowDis: { opacity: 0.35 },
  weekNumWrap:     { alignItems: 'center' },
  weekNumLabel:    { fontSize: 11, color: 'rgba(255,255,255,0.75)' },
  weekNum:         { fontSize: 32, fontWeight: '900', color: '#fff', lineHeight: 38 },

  heroContent: { flexDirection: 'row', alignItems: 'center', gap: 18, marginTop: 16, paddingBottom: 8 },
  fruitWrap:   { width: 80, height: 80, borderRadius: 24, backgroundColor: 'rgba(255,255,255,0.25)', justifyContent: 'center', alignItems: 'center' },
  fruitEmoji:  { fontSize: 42 },
  fruitTitle:  { fontSize: 12, color: 'rgba(255,255,255,0.75)', marginBottom: 2 },
  fruitSize:   { fontSize: 26, fontWeight: '800', color: '#fff' },
  fruitName:   { fontSize: 13, color: 'rgba(255,255,255,0.85)' },
  fruitWeight: { fontSize: 12, color: 'rgba(255,255,255,0.7)', marginTop: 2 },

  // Barre de progression
  progressWrap:  { paddingHorizontal: 20, paddingVertical: 10, backgroundColor: '#fff', borderBottomWidth: 0.5, borderBottomColor: '#EAE0EA' },
  progressTrack: { height: 4, backgroundColor: '#EAE0EA', borderRadius: 2, marginBottom: 4 },
  progressBar:   { height: 4, borderRadius: 2 },
  progressLabel: { fontSize: 11, color: '#A894A8', textAlign: 'right' },

  // Tabs
  tabs:    { flexDirection: 'row', backgroundColor: '#fff', borderBottomWidth: 0.5, borderBottomColor: '#EAE0EA' },
  tab:     { flex: 1, paddingVertical: 12, alignItems: 'center', borderBottomWidth: 3, borderBottomColor: 'transparent' },
  tabText: { fontSize: 13, color: '#A894A8', fontWeight: '500' },

  // Scroll
  scroll:        { flex: 1 },
  scrollContent: { padding: 20 },

  // Cards
  card: {
    backgroundColor: '#fff', borderRadius: 20, padding: 18, marginBottom: 16,
    shadowColor: '#2D1F2D', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.07, shadowRadius: 8, elevation: 3,
  },
  cardTitle: { fontSize: 16, fontWeight: '700', color: '#2D1F2D', marginBottom: 14 },

  listItem:  { flexDirection: 'row', alignItems: 'flex-start', gap: 10, marginBottom: 10 },
  dot:       { width: 8, height: 8, borderRadius: 4, marginTop: 6 },
  listText:  { flex: 1, fontSize: 14, color: '#3D2D3D', lineHeight: 22 },

  checkItem:   { flexDirection: 'row', alignItems: 'flex-start', gap: 12, marginBottom: 12 },
  checkCircle: { width: 22, height: 22, borderRadius: 11, borderWidth: 2, justifyContent: 'center', alignItems: 'center', marginTop: 1 },
  checkDot:    { width: 10, height: 10, borderRadius: 5 },

  sizeCard:    { borderRadius: 18, padding: 18, flexDirection: 'row', alignItems: 'center', gap: 18, marginBottom: 16 },
  sizeCardEmoji: { fontSize: 48 },
  sizeCardTitle: { fontSize: 16, fontWeight: '700', color: '#2D1F2D', marginBottom: 4 },
  sizeCardSub:   { fontSize: 13, color: '#6B5570' },

  trimCard:    {
    backgroundColor: '#fff', borderRadius: 18, padding: 16, borderLeftWidth: 4, marginBottom: 16,
    shadowColor: '#2D1F2D', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.06, shadowRadius: 8, elevation: 2,
  },
  trimCardTitle: { fontSize: 15, fontWeight: '700', color: '#2D1F2D', marginBottom: 6 },
  trimCardText:  { fontSize: 14, color: '#6B5570', lineHeight: 22 },

  medicalCard: {
    flexDirection: 'row', alignItems: 'flex-start', gap: 14,
    backgroundColor: '#E6F4FF', borderRadius: 18, padding: 16, marginBottom: 16,
    borderWidth: 0.5, borderColor: '#B5D4F4',
  },
  medicalIcon:  { fontSize: 28 },
  medicalTitle: { fontSize: 14, fontWeight: '700', color: '#185FA5', marginBottom: 4 },
  medicalText:  { fontSize: 13, color: '#185FA5', lineHeight: 20 },

  // Navigation bas
  bottomNav: { flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: 8 },
  bottomNavBtn: {
    flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    gap: 6, borderRadius: 16, paddingVertical: 12, paddingHorizontal: 14,
    backgroundColor: '#fff',
    shadowColor: '#2D1F2D', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.07, shadowRadius: 6, elevation: 2,
  },
  bottomNavBtnPrev: {},
  bottomNavBtnNext: {},
  bottomNavIcon:    { fontSize: 20, color: '#2D1F2D', fontWeight: '700' },
  bottomNavText:    { fontSize: 13, color: '#2D1F2D', fontWeight: '600' },
  bottomNavCenter:  { alignItems: 'center', paddingHorizontal: 8 },
  bottomNavWeekNum: { fontSize: 22, fontWeight: '800', color: '#2D1F2D' },
  bottomNavWeekLabel: { fontSize: 11, color: '#A894A8' },
});
