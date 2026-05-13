import React from 'react';
import { View, Text, ScrollView, StyleSheet, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useQuery } from '@tanstack/react-query';
import { getVaccines } from '../../api';
import { VaccineCard } from '../../components/vaccine/VaccineCard';
import { COLORS } from '../../constants';

const AGE_GROUPS = [
  { label: 'Naissance', months: [0] },
  { label: '2 mois',    months: [2] },
  { label: '3 mois',    months: [3] },
  { label: '4 mois',    months: [4] },
  { label: '9 mois',    months: [9] },
  { label: '12 mois',   months: [12] },
  { label: '18 mois',   months: [18] },
  { label: '24 mois',   months: [24] },
];

const MOCK_VACCINES = [
  { id: 1, ageMonths: 0,  doses: 1, mandatory: true,  translation: { name: 'BCG (Tuberculose)', description: 'Vaccin contre la tuberculose.', sideEffects: 'Réaction locale légère.', recommendations: 'Recommandé à la naissance.' } },
  { id: 2, ageMonths: 0,  doses: 3, mandatory: true,  translation: { name: 'Hépatite B', description: 'Protection contre l\'hépatite B.', sideEffects: 'Légère douleur au site d\'injection.', recommendations: '3 doses : naissance, 2 mois, 6 mois.' } },
  { id: 3, ageMonths: 2,  doses: 3, mandatory: true,  translation: { name: 'Pentavalent (DTP-HepB-Hib)', description: 'Vaccin combiné contre 5 maladies.', sideEffects: 'Fièvre légère, irritabilité.', recommendations: 'À 6, 10 et 14 semaines.' } },
  { id: 4, ageMonths: 2,  doses: 3, mandatory: true,  translation: { name: 'Pneumocoque (PCV)', description: 'Protection contre les pneumocoques.', sideEffects: 'Fièvre, réaction locale légère.', recommendations: '3 doses recommandées.' } },
  { id: 5, ageMonths: 9,  doses: 1, mandatory: true,  translation: { name: 'Fièvre jaune', description: 'Vaccin contre la fièvre jaune.', sideEffects: 'Fièvre légère, maux de tête.', recommendations: '1 dose protège à vie.' } },
  { id: 6, ageMonths: 9,  doses: 2, mandatory: true,  translation: { name: 'Rougeole-Oreillons-Rubéole (ROR)', description: 'Vaccin combiné contre 3 maladies virales.', sideEffects: 'Légère éruption cutanée 5-12 jours après.', recommendations: '1ère dose à 9 mois, 2e à 15-18 mois.' } },
  { id: 7, ageMonths: 12, doses: 1, mandatory: false, translation: { name: 'Méningite A (MenA)', description: 'Protection contre la méningite à méningocoque A.', sideEffects: 'Légère douleur au site d\'injection.', recommendations: 'Recommandé dans la ceinture africaine.' } },
];

export default function VaccineScreen() {
  const { data: vaccines } = useQuery({
    queryKey: ['vaccines'],
    queryFn: getVaccines,
    placeholderData: MOCK_VACCINES as any,
  });

  const list = vaccines ?? MOCK_VACCINES;

  return (
    <View style={styles.root}>
      <StatusBar barStyle="dark-content" />
      <SafeAreaView edges={['top']} style={styles.header}>
        <Text style={styles.title}>💉 Calendrier vaccinal</Text>
        <Text style={styles.sub}>De la naissance à 24 mois</Text>
      </SafeAreaView>

      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent}>
        {AGE_GROUPS.map(group => {
          const groupVaccines = list.filter((v: any) => group.months.includes(v.ageMonths));
          if (groupVaccines.length === 0) return null;
          return (
            <View key={group.label} style={styles.group}>
              <View style={styles.groupHeader}>
                <View style={styles.groupDot} />
                <Text style={styles.groupLabel}>{group.label}</Text>
              </View>
              {groupVaccines.map((v: any) => (
                <VaccineCard key={v.id} vaccine={v} />
              ))}
            </View>
          );
        })}
        <View style={{ height: 32 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root:          { flex: 1, backgroundColor: '#F9F4F4' },
  header:        { backgroundColor: '#fff', paddingHorizontal: 20, paddingBottom: 16 },
  title:         { fontSize: 26, fontWeight: '800', color: '#2D1F2D' },
  sub:           { fontSize: 13, color: '#A894A8', marginTop: 4 },
  scroll:        { flex: 1 },
  scrollContent: { padding: 20 },
  group:         { marginBottom: 24 },
  groupHeader:   { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 10 },
  groupDot:      { width: 12, height: 12, borderRadius: 6, backgroundColor: COLORS.secondary },
  groupLabel:    { fontSize: 16, fontWeight: '700', color: '#2D1F2D' },
});
