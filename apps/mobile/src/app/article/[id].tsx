import React, { useRef, useEffect, useState } from 'react';
import {
  View, Text, ScrollView, StyleSheet, TouchableOpacity,
  Animated, StatusBar, Image, Dimensions, Share,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useQuery } from '@tanstack/react-query';
import { getArticleById } from '../../api';
import { useAppStore } from '../../store';
import { COLORS } from '../../constants';

const { width } = Dimensions.get('window');
const IMG_H = 280;

const MOCK_ARTICLE = {
  id: 10,
  type: 'week',
  weekNumber: 8,
  coverImageUrl: 'https://images.unsplash.com/photo-1590650153855-d9e808231d41?w=800',
  readingTimeMin: 5,
  publishedAt: '2024-01-15',
  translation: {
    title: 'Semaine 8 de grossesse',
    summary: 'Le fœtus mesure environ 1,6 cm. Ses traits du visage commencent à se dessiner.',
    body: `<section>
      <h2>Développement de bébé</h2>
      <p>À 8 semaines, tous les organes principaux sont en formation. Les bras et les jambes sont visibles, les doigts commencent à se former. Le cœur bat à environ 150-170 battements par minute — deux fois plus vite que le vôtre !</p>
    </section>
    <section>
      <h2>Taille et poids</h2>
      <p>Votre bébé mesure environ <strong>1,6 cm</strong>, soit la taille d'une myrtille, et pèse environ <strong>1 gramme</strong>. Sa croissance est fulgurante — il double de taille toutes les semaines.</p>
    </section>
    <section>
      <h2>Votre corps cette semaine</h2>
      <p>Les nausées matinales sont souvent à leur pic à 8 semaines. L'utérus grossit mais n'est pas encore visible de l'extérieur. Vous pouvez ressentir des seins tendus et une fatigue intense.</p>
    </section>
    <section>
      <h2>Conseils de la semaine</h2>
      <p>C'est le moment idéal pour prendre rendez-vous avec votre gynécologue ou sage-femme pour la première consultation prénatale. Pensez à prendre de l'acide folique quotidiennement.</p>
    </section>`,
  },
  medias: [
    { id: 1, url: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400', type: 'image', altText: 'Développement fœtal semaine 8', caption: 'Le fœtus à 8 semaines' },
    { id: 2, url: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400', type: 'image', altText: 'Échographie', caption: 'Première échographie' },
  ],
  tags: [
    { id: 1, translation: { label: 'Grossesse' } },
    { id: 2, translation: { label: 'Développement' } },
  ],
};

// Body parser simple : transforme le HTML en composants natifs
function ArticleBody({ html }: { html: string }) {
  const sections = html.split(/<\/?section>/).filter(Boolean);

  return (
    <View>
      {sections.map((section, i) => {
        const h2Match = section.match(/<h2>(.*?)<\/h2>/);
        const title   = h2Match ? h2Match[1] : null;
        const body    = section.replace(/<h2>.*?<\/h2>/, '').replace(/<[^>]+>/g, '').trim();

        if (!body) return null;

        return (
          <View key={i} style={styles.bodySection}>
            {title && <Text style={styles.bodyH2}>{title}</Text>}
            <Text style={styles.bodyP}>{body}</Text>
          </View>
        );
      })}
    </View>
  );
}

export default function ArticleScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router  = useRouter();
  const scrollY = useRef(new Animated.Value(0)).current;
  const { toggleFavorite, isFavorite } = useAppStore();
  const [activeGallery, setActiveGallery] = useState(0);

  const articleId  = Number(id);
  const favorited  = isFavorite(articleId);

  const { data: article } = useQuery({
    queryKey: ['article', articleId],
    queryFn: () => getArticleById(articleId),
    enabled: !!id,
    placeholderData: MOCK_ARTICLE as any,
  });

  const displayArticle = article || MOCK_ARTICLE;
  const t = displayArticle.translation;

  const handleShare = async () => {
    await Share.share({
      message: `${t?.title}\n\n${t?.summary}\n\nVia Santé Maman & Bébé`,
    });
  };

  // Parallax image
  const imgTranslate = scrollY.interpolate({ inputRange: [-IMG_H, 0, IMG_H], outputRange: [IMG_H / 2, 0, -IMG_H / 3], extrapolate: 'clamp' });
  const imgOpacity   = scrollY.interpolate({ inputRange: [0, IMG_H * 0.6], outputRange: [1, 0.4], extrapolate: 'clamp' });

  // Header apparaît au scroll
  const headerBg = scrollY.interpolate({ inputRange: [IMG_H - 80, IMG_H - 40], outputRange: ['rgba(249,244,244,0)', 'rgba(249,244,244,1)'], extrapolate: 'clamp' });
  const headerTitleOp = scrollY.interpolate({ inputRange: [IMG_H - 60, IMG_H - 20], outputRange: [0, 1], extrapolate: 'clamp' });

  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" />

      {/* Header flottant */}
      <Animated.View style={[styles.floatingHeader, { backgroundColor: headerBg }]}>
        <SafeAreaView edges={['top']}>
          <View style={styles.headerRow}>
            <TouchableOpacity style={styles.headerBtn} onPress={() => router.back()}>
              <Text style={styles.headerBtnIcon}>‹</Text>
            </TouchableOpacity>

            <Animated.Text style={[styles.headerScrollTitle, { opacity: headerTitleOp }]} numberOfLines={1}>
              {t?.title}
            </Animated.Text>

            <View style={styles.headerActions}>
              <TouchableOpacity style={styles.headerBtn} onPress={() => toggleFavorite(articleId)}>
                <Text style={styles.headerBtnIcon}>{favorited ? '❤️' : '🤍'}</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.headerBtn} onPress={handleShare}>
                <Text style={styles.headerBtnIcon}>↑</Text>
              </TouchableOpacity>
            </View>
          </View>
        </SafeAreaView>
      </Animated.View>

      <Animated.ScrollView
        style={styles.scroll}
        showsVerticalScrollIndicator={false}
        onScroll={Animated.event([{ nativeEvent: { contentOffset: { y: scrollY } } }], { useNativeDriver: false })}
        scrollEventThrottle={16}
      >
        {/* Image hero avec parallax */}
        <View style={styles.heroContainer}>
          <Animated.View style={[styles.heroImgWrap, { transform: [{ translateY: imgTranslate }], opacity: imgOpacity }]}>
            {displayArticle.coverImageUrl ? (
              <Image source={{ uri: displayArticle.coverImageUrl }} style={styles.heroImg} />
            ) : (
              <LinearGradient colors={['#E8707A', '#C04E59']} style={styles.heroImg} />
            )}
          </Animated.View>

          {/* Badge type */}
          <View style={styles.heroBadge}>
            <Text style={styles.heroBadgeText}>
              {displayArticle.type === 'week' ? `📅 Semaine ${displayArticle.weekNumber}` :
               displayArticle.type === 'recipe' ? '🍽 Recette' :
               displayArticle.type === 'vaccine' ? '💉 Vaccin' : '📖 Article'}
            </Text>
          </View>
        </View>

        {/* Contenu principal */}
        <View style={styles.content}>

          {/* Titre + méta */}
          <View style={styles.titleBlock}>
            <Text style={styles.title}>{t?.title}</Text>

            <View style={styles.metaRow}>
              {displayArticle.readingTimeMin && (
                <View style={styles.metaChip}>
                  <Text style={styles.metaChipText}>⏱ {displayArticle.readingTimeMin} min</Text>
                </View>
              )}
              {displayArticle.type === 'week' && (
                <View style={[styles.metaChip, styles.metaChipPrimary]}>
                  <Text style={[styles.metaChipText, styles.metaChipTextPrimary]}>
                    Sem. {displayArticle.weekNumber}
                  </Text>
                </View>
              )}
              {displayArticle.tags?.map((tag: any) => (
                <View key={tag.id} style={styles.metaChip}>
                  <Text style={styles.metaChipText}>{tag.translation?.label}</Text>
                </View>
              ))}
            </View>
          </View>

          {/* Résumé */}
          <View style={styles.summaryBox}>
            <Text style={styles.summaryText}>{t?.summary}</Text>
          </View>

          {/* Faits clés — semaine grossesse */}
          {displayArticle.type === 'week' && (
            <View style={styles.keyFacts}>
              <Text style={styles.keyFactsTitle}>En bref cette semaine</Text>
              <View style={styles.keyFactsGrid}>
                {WEEK_FACTS[displayArticle.weekNumber ?? 1]?.map((fact: any, i: number) => (
                  <View key={i} style={[styles.factCard, { backgroundColor: fact.color + '18' }]}>
                    <Text style={styles.factIcon}>{fact.icon}</Text>
                    <Text style={styles.factLabel}>{fact.label}</Text>
                    <Text style={[styles.factValue, { color: fact.color }]}>{fact.value}</Text>
                  </View>
                ))}
              </View>
            </View>
          )}

          {/* Corps de l'article */}
          {t?.body && (
            <View style={styles.bodyBlock}>
              <ArticleBody html={t.body} />
            </View>
          )}

          {/* Galerie */}
          {displayArticle.medias && displayArticle.medias.length > 0 && (
            <View style={styles.gallery}>
              <Text style={styles.galleryTitle}>🖼 Galerie</Text>
              <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                {displayArticle.medias.map((media: any, i: number) => (
                  <TouchableOpacity key={media.id} onPress={() => setActiveGallery(i)} style={styles.galleryThumbWrap}>
                    <Image source={{ uri: media.url }} style={styles.galleryThumb} />
                    {media.caption && (
                      <Text style={styles.galleryCaption} numberOfLines={2}>{media.caption}</Text>
                    )}
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </View>
          )}

          {/* Navigation semaines */}
          {displayArticle.type === 'week' && displayArticle.weekNumber && (
            <View style={styles.weekNav}>
              {displayArticle.weekNumber > 1 && (
                <TouchableOpacity
                  style={styles.weekNavBtn}
                  onPress={() => router.replace(`/week/${displayArticle.weekNumber! - 1}`)}
                >
                  <Text style={styles.weekNavIcon}>‹</Text>
                  <Text style={styles.weekNavText}>Semaine {displayArticle.weekNumber! - 1}</Text>
                </TouchableOpacity>
              )}
              <View style={{ flex: 1 }} />
              {displayArticle.weekNumber < 42 && (
                <TouchableOpacity
                  style={[styles.weekNavBtn, styles.weekNavBtnRight]}
                  onPress={() => router.replace(`/week/${displayArticle.weekNumber! + 1}`)}
                >
                  <Text style={styles.weekNavText}>Semaine {displayArticle.weekNumber! + 1}</Text>
                  <Text style={styles.weekNavIcon}>›</Text>
                </TouchableOpacity>
              )}
            </View>
          )}
        </View>

        <View style={{ height: 40 }} />
      </Animated.ScrollView>
    </View>
  );
}

const WEEK_FACTS: Record<number, Array<{ icon: string; label: string; value: string; color: string }>> = {
  8: [
    { icon: '📏', label: 'Taille', value: '1,6 cm', color: '#E8707A' },
    { icon: '⚖️', label: 'Poids', value: '~1 g', color: '#A78BCC' },
    { icon: '❤️', label: 'Rythme cardiaque', value: '150-170 bpm', color: '#E85D7A' },
    { icon: '🗓', label: 'Trimestre', value: '1er', color: '#F4A261' },
  ],
  12: [
    { icon: '📏', label: 'Taille', value: '5,4 cm', color: '#E8707A' },
    { icon: '⚖️', label: 'Poids', value: '14 g', color: '#A78BCC' },
    { icon: '🫀', label: 'Organes', value: 'Formés', color: '#2EC4B6' },
    { icon: '🗓', label: 'Fin trimestre', value: 'T1 ✓', color: '#5BC36A' },
  ],
};

const styles = StyleSheet.create({
  root:  { flex: 1, backgroundColor: '#F9F4F4' },
  scroll:{ flex: 1 },

  // Header flottant
  floatingHeader: { position: 'absolute', top: 0, left: 0, right: 0, zIndex: 100 },
  headerRow:      { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 8 },
  headerBtn: {
    width: 38, height: 38, borderRadius: 19,
    backgroundColor: 'rgba(255,255,255,0.9)', justifyContent: 'center', alignItems: 'center',
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 3,
  },
  headerBtnIcon:      { fontSize: 20, color: '#2D1F2D', fontWeight: '700' },
  headerScrollTitle:  { flex: 1, fontSize: 14, fontWeight: '700', color: '#2D1F2D', textAlign: 'center', marginHorizontal: 8 },
  headerActions:      { flexDirection: 'row', gap: 8 },

  // Hero image
  heroContainer: { height: IMG_H, overflow: 'hidden' },
  heroImgWrap:   { height: IMG_H + 60, marginTop: -30 },
  heroImg:       { width, height: IMG_H + 60 },
  heroBadge: {
    position: 'absolute', bottom: 16, left: 20,
    backgroundColor: 'rgba(0,0,0,0.45)', borderRadius: 14,
    paddingHorizontal: 12, paddingVertical: 6,
  },
  heroBadgeText: { fontSize: 13, color: '#fff', fontWeight: '600' },

  // Contenu
  content: {
    backgroundColor: '#F9F4F4', borderTopLeftRadius: 28, borderTopRightRadius: 28,
    marginTop: -28, paddingHorizontal: 20, paddingTop: 24,
  },

  titleBlock: { marginBottom: 16 },
  title:      { fontSize: 26, fontWeight: '800', color: '#2D1F2D', lineHeight: 34, marginBottom: 12 },
  metaRow:    { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  metaChip:   { backgroundColor: '#EAE0EA', borderRadius: 12, paddingHorizontal: 10, paddingVertical: 4 },
  metaChipPrimary: { backgroundColor: '#F5A0A822' },
  metaChipText:        { fontSize: 12, color: '#6B5570', fontWeight: '500' },
  metaChipTextPrimary: { color: '#E8707A', fontWeight: '700' },

  summaryBox: {
    backgroundColor: '#fff', borderRadius: 18, padding: 16, marginBottom: 20,
    borderLeftWidth: 4, borderLeftColor: '#E8707A',
    shadowColor: '#2D1F2D', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.06, shadowRadius: 8, elevation: 2,
  },
  summaryText: { fontSize: 15, color: '#2D1F2D', lineHeight: 24, fontStyle: 'italic' },

  // Faits clés
  keyFacts:     { marginBottom: 24 },
  keyFactsTitle:{ fontSize: 16, fontWeight: '700', color: '#2D1F2D', marginBottom: 12 },
  keyFactsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  factCard:     { flex: 1, minWidth: '44%', borderRadius: 16, padding: 14, alignItems: 'center' },
  factIcon:     { fontSize: 24, marginBottom: 6 },
  factLabel:    { fontSize: 11, color: '#6B5570', marginBottom: 4 },
  factValue:    { fontSize: 16, fontWeight: '800' },

  // Body
  bodyBlock:   { marginBottom: 24 },
  bodySection: { marginBottom: 20 },
  bodyH2: {
    fontSize: 18, fontWeight: '700', color: '#2D1F2D', marginBottom: 10,
    paddingLeft: 12, borderLeftWidth: 3, borderLeftColor: '#E8707A',
  },
  bodyP: { fontSize: 15, color: '#3D2D3D', lineHeight: 26 },

  // Galerie
  gallery:        { marginBottom: 24 },
  galleryTitle:   { fontSize: 16, fontWeight: '700', color: '#2D1F2D', marginBottom: 12 },
  galleryThumbWrap: { marginRight: 12, width: 160 },
  galleryThumb:   { width: 160, height: 110, borderRadius: 14 },
  galleryCaption: { fontSize: 11, color: '#6B5570', marginTop: 6, lineHeight: 16 },

  // Navigation semaines
  weekNav: { flexDirection: 'row', alignItems: 'center', marginBottom: 8, gap: 10 },
  weekNavBtn: {
    flexDirection: 'row', alignItems: 'center', gap: 6,
    backgroundColor: '#fff', borderRadius: 16, paddingHorizontal: 16, paddingVertical: 10,
    shadowColor: '#2D1F2D', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.07, shadowRadius: 8, elevation: 2,
  },
  weekNavBtnRight: { },
  weekNavIcon:  { fontSize: 20, color: '#E8707A', fontWeight: '700' },
  weekNavText:  { fontSize: 13, color: '#2D1F2D', fontWeight: '600' },
});
