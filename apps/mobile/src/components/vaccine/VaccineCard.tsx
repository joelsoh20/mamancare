import React, { useState } from 'react';
import { TouchableOpacity, View, Text, StyleSheet, LayoutAnimation } from 'react-native';
import { COLORS } from '../../constants';
import type { Vaccine } from '@smi/types';

interface VaccineCardProps {
  vaccine: Vaccine;
}

export const VaccineCard: React.FC<VaccineCardProps> = ({ vaccine }) => {
  const [expanded, setExpanded] = useState(false);
  const t = vaccine.translation;

  const toggle = () => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setExpanded(e => !e);
  };

  return (
    <TouchableOpacity onPress={toggle} style={styles.card} activeOpacity={0.9}>
      <View style={styles.header}>
        <View style={styles.ageBubble}>
          <Text style={styles.ageText}>{vaccine.ageMonths}m</Text>
        </View>
        <View style={styles.info}>
          <Text style={styles.name}>{t?.name}</Text>
          <View style={styles.meta}>
            <View style={[styles.tag, vaccine.mandatory ? styles.mandatory : styles.optional]}>
              <Text style={styles.tagText}>{vaccine.mandatory ? '⚑ Obligatoire' : '○ Recommandé'}</Text>
            </View>
            <Text style={styles.doses}>{vaccine.doses} dose(s)</Text>
          </View>
        </View>
        <Text style={styles.chevron}>{expanded ? '▲' : '▼'}</Text>
      </View>

      {expanded && (
        <View style={styles.body}>
          <Text style={styles.desc}>{t?.description}</Text>
          {t?.sideEffects && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>⚠️ Effets secondaires</Text>
              <Text style={styles.sectionText}>{t.sideEffects}</Text>
            </View>
          )}
          {t?.recommendations && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>💡 Recommandations</Text>
              <Text style={styles.sectionText}>{t.recommendations}</Text>
            </View>
          )}
        </View>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.surface, borderRadius: 16, marginBottom: 12,
    shadowColor: '#2D1F2D', shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07, shadowRadius: 8, elevation: 3,
    overflow: 'hidden',
  },
  header: { flexDirection: 'row', alignItems: 'center', padding: 14 },
  ageBubble: {
    width: 48, height: 48, borderRadius: 24,
    backgroundColor: COLORS.secondary + '22',
    justifyContent: 'center', alignItems: 'center', marginRight: 12,
  },
  ageText:  { fontSize: 14, fontWeight: '800', color: COLORS.secondary },
  info:     { flex: 1 },
  name:     { fontSize: 15, fontWeight: '700', color: COLORS.textPrimary, marginBottom: 4 },
  meta:     { flexDirection: 'row', alignItems: 'center', gap: 8 },
  tag:      { paddingHorizontal: 8, paddingVertical: 2, borderRadius: 10 },
  mandatory:{ backgroundColor: COLORS.primaryLight },
  optional: { backgroundColor: COLORS.muted },
  tagText:  { fontSize: 11, fontWeight: '600', color: COLORS.textSecondary },
  doses:    { fontSize: 12, color: COLORS.textMuted },
  chevron:  { fontSize: 12, color: COLORS.textMuted, paddingLeft: 8 },
  body: {
    paddingHorizontal: 14, paddingBottom: 14,
    borderTopWidth: 1, borderTopColor: COLORS.border,
  },
  desc:         { fontSize: 13, color: COLORS.textSecondary, lineHeight: 20, marginTop: 10 },
  section:      { marginTop: 10 },
  sectionTitle: { fontSize: 13, fontWeight: '700', color: COLORS.textPrimary, marginBottom: 4 },
  sectionText:  { fontSize: 13, color: COLORS.textSecondary, lineHeight: 19 },
});
