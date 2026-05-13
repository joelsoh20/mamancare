import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams } from 'expo-router';
import { useQuery } from '@tanstack/react-query';
import { getMilestones } from '../../api';
import { COLORS } from '../../constants';

const CATEGORIES = [
  { key: 'moteur',   label: 'Motricité', icon: '🏃' },
  { key: 'langage',  label: 'Langage',   icon: '💬' },
  { key: 'social',   label: 'Social',    icon: '🤝' },
  { key: 'cognitif', label: 'Cognitif',  icon: '🧠' },
];

const MOCK_MILESTONES = [
  { id: 1, month: 1,  category: 'moteur',   alertIfAbsent: true,  translation: { title: 'Soulève la tête', description: 'En position ventrale, bébé commence à soulever brièvement la tête.', tips: 'Faites de courtes séances de tummy time chaque jour.' } },
  { id: 2, month: 1,  category: 'social',   alertIfAbsent: true,  translation: { title: 'Premier sourire', description: 'Bébé peut faire son premier sourire social.', tips: 'Parlez-lui en maintenant un contact visuel.' } },
  { id: 3, month: 2,  category: 'langage',  alertIfAbsent: true,  translation: { title: 'Premiers gazouillis', description: 'Bébé émet des sons doux comme "aah" et "ooh".', tips: 'Répondez à ses vocalisations pour encourager le dialogue.' } },
  { id: 4, month: 3,  category: 'moteur',   alertIfAbsent: true,  translation: { title: 'Tient sa tête', description: 'Bébé tient bien sa tête droite quand il est porté.', tips: 'Portez-le en position verticale.' } },
  { id: 5, month: 4,  category: 'cognitif', alertIfAbsent: false, translation: { title: 'Suit des objets', description: 'Bébé suit un objet en mouvement sur 180°.', tips: 'Utilisez des jouets colorés pour stimuler sa vision.' } },
  { id: 6, month: 6,  category: 'moteur',   alertIfAbsent: true,  translation: { title: 'S\'assoit avec appui', description: 'Bébé peut s\'asseoir avec soutien.', tips: 'Asseyez-le contre des coussins.' } },
  { id: 7, month: 6,  category: 'langage',  alertIfAbsent: true,  translation: { title: 'Réagit à son prénom', description: 'Bébé se retourne quand on l\'appelle.', tips: 'Appelez-le souvent par son prénom.' } },
  { id: 8, month: 9,  category: 'moteur',   alertIfAbsent: true,  translation: { title: 'Se tient debout', description: 'Bébé peut se lever en s\'aidant des meubles.', tips: 'Sécurisez l\'espace autour de lui.' } },
  { id: 9, month: 12, category: 'langage',  alertIfAbsent: true,  translation: { title: 'Dit "mama" ou "papa"', description: 'Bébé prononce au moins un mot avec sens.', tips: 'Lisez-lui des livres et nommez les objets.' } },
];

export default function MilestoneScreen() {
  const { month } = useLocalSearchParams<{ month: string }>();
  const monthNum = parseInt(month ?? '1', 10);
  const [activecat, setActiveCat] = useState<string | null>(null);

  const { data: milestones } = useQuery({
    queryKey: ['milestones', monthNum],
    queryFn: () => getMilestones(monthNum),
    placeholderData: MOCK_MILESTONES.filter(m => m.month === monthNum) as any,
  });

  const list = (milestones ?? MOCK_MILESTONES).filter((m: any) =>
    m.month === monthNum && (activecat ? m.category === activecat : true)
  );

  const CAT_COLORS: Record<string, string> = {
    moteur: COLORS.primary, langage: COLORS.teal,
    social: COLORS.accent,  cognitif: COLORS.lavender,
  };

  return (
    <View style={styles.root}>
      <StatusBar barStyle="dark-content" />
      <SafeAreaView edges={['top']} style={styles.header}>
        <Text style={styles.title}>Mois {monthNum}</Text>
        <Text style={styles.sub}>Jalons de développement</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.catScroll}>
          <TouchableOpacity
            style={[styles.catChip, !activecat && styles.catChipActive]}
            onPress={() => setActiveCat(null)}
          >
            <Text style={styles.catChipText}>Tous</Text>
          </TouchableOpacity>
          {CATEGORIES.map(c => (
            <TouchableOpacity
              key={c.key}
              style={[styles.catChip, activecat === c.key && { backgroundColor: CAT_COLORS[c.key] }]}
              onPress={() => setActiveCat(activecat === c.key ? null : c.key)}
            >
              <Text style={styles.catChipText}>{c.icon} {c.label}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </SafeAreaView>

      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent}>
        {list.length === 0 ? (
          <View style={styles.empty}>
            <Text style={styles.emptyIcon}>🌱</Text>
            <Text style={styles.emptyText}>Aucun jalon pour ce mois</Text>
          </View>
        ) : (
          list.map((m: any) => {
            const color = CAT_COLORS[m.category] || COLORS.primary;
            const cat   = CATEGORIES.find(c => c.key === m.category);
            return (
              <View key={m.id} style={[styles.card, { borderLeftColor: color }]}>
                <View style={styles.cardHeader}>
                  <Text style={styles.cardIcon}>{cat?.icon}</Text>
                  <Text style={[styles.cardCat, { color }]}>{cat?.label}</Text>
                  {m.alertIfAbsent && (
                    <View style={styles.alertBadge}>
                      <Text style={styles.alertBadgeText}>À surveiller</Text>
                    </View>
                  )}
                </View>
                <Text style={styles.cardTitle}>{m.translation?.title}</Text>
                <Text style={styles.cardDesc}>{m.translation?.description}</Text>
                {m.translation?.tips && (
                  <View style={styles.tipBox}>
                    <Text style={styles.tipText}>💡 {m.translation.tips}</Text>
                  </View>
                )}
              </View>
            );
          })
        )}
        <View style={{ height: 32 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root:          { flex: 1, backgroundColor: '#F9F4F4' },
  header:        { backgroundColor: '#fff', paddingHorizontal: 20, paddingBottom: 12 },
  title:         { fontSize: 26, fontWeight: '800', color: '#2D1F2D' },
  sub:           { fontSize: 13, color: '#A894A8', marginTop: 2, marginBottom: 12 },
  catScroll:     { },
  catChip: {
    backgroundColor: '#F2EDF0', borderRadius: 20,
    paddingHorizontal: 14, paddingVertical: 7, marginRight: 8,
  },
  catChipActive: { backgroundColor: COLORS.primary },
  catChipText:   { fontSize: 13, fontWeight: '600', color: '#2D1F2D' },
  scroll:        { flex: 1 },
  scrollContent: { padding: 20 },
  card: {
    backgroundColor: '#fff', borderRadius: 16, padding: 16,
    marginBottom: 14, borderLeftWidth: 4,
    shadowColor: '#2D1F2D', shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07, shadowRadius: 8, elevation: 3,
  },
  cardHeader:    { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 8 },
  cardIcon:      { fontSize: 18 },
  cardCat:       { fontSize: 12, fontWeight: '700' },
  alertBadge:    { marginLeft: 'auto', backgroundColor: '#FFF0DC', borderRadius: 10, paddingHorizontal: 8, paddingVertical: 2 },
  alertBadgeText:{ fontSize: 11, color: '#D07832', fontWeight: '600' },
  cardTitle:     { fontSize: 16, fontWeight: '700', color: '#2D1F2D', marginBottom: 6 },
  cardDesc:      { fontSize: 14, color: '#6B5570', lineHeight: 22, marginBottom: 8 },
  tipBox:        { backgroundColor: '#F2EDF0', borderRadius: 10, padding: 10 },
  tipText:       { fontSize: 13, color: '#6B5570', lineHeight: 20 },
  empty:         { alignItems: 'center', marginTop: 60 },
  emptyIcon:     { fontSize: 48, marginBottom: 12 },
  emptyText:     { fontSize: 15, color: '#6B5570' },
});
