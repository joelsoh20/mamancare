import React, { useState } from 'react';
import {
  View, Text, TextInput, ScrollView, StyleSheet,
  TouchableOpacity, ActivityIndicator, StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useQuery } from '@tanstack/react-query';
import { search } from '../api';
import { ArticleCard } from '../components/article/ArticleCard';
import { COLORS } from '../constants';

export default function SearchScreen() {
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [submitted, setSubmitted] = useState('');

  const { data, isLoading } = useQuery({
    queryKey: ['search', submitted],
    queryFn: () => search(submitted),
    enabled: submitted.length >= 2,
  });

  const handleSearch = () => {
    if (query.trim().length >= 2) setSubmitted(query.trim());
  };

  const total = (data?.articles?.length ?? 0) + (data?.recipes?.length ?? 0) + (data?.vaccines?.length ?? 0);

  return (
    <View style={styles.root}>
      <StatusBar barStyle="dark-content" />
      <SafeAreaView edges={['top']} style={styles.header}>
        <Text style={styles.title}>Recherche</Text>
        <View style={styles.inputRow}>
          <TextInput
            style={styles.input}
            placeholder="Articles, recettes, vaccins…"
            placeholderTextColor={COLORS.textMuted}
            value={query}
            onChangeText={setQuery}
            onSubmitEditing={handleSearch}
            returnKeyType="search"
          />
          <TouchableOpacity style={styles.searchBtn} onPress={handleSearch}>
            <Text style={styles.searchBtnText}>🔍</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>

      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent}>
        {isLoading && <ActivityIndicator color={COLORS.primary} style={{ marginTop: 40 }} />}

        {!isLoading && submitted && total === 0 && (
          <View style={styles.empty}>
            <Text style={styles.emptyIcon}>🔍</Text>
            <Text style={styles.emptyText}>Aucun résultat pour « {submitted} »</Text>
          </View>
        )}

        {(data?.articles?.length ?? 0) > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Articles ({data!.articles.length})</Text>
            {data!.articles.map((a: any) => (
              <ArticleCard key={a.id} article={a} onPress={() => router.push(`/article/${a.id}`)} />
            ))}
          </View>
        )}

        {(data?.vaccines?.length ?? 0) > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Vaccins ({data!.vaccines.length})</Text>
            {data!.vaccines.map((v: any) => (
              <TouchableOpacity key={v.id} style={styles.vaccineChip} onPress={() => router.push('/vaccine')}>
                <Text style={styles.vaccineChipText}>💉 {v.translation?.name}</Text>
              </TouchableOpacity>
            ))}
          </View>
        )}

        <View style={{ height: 32 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root:          { flex: 1, backgroundColor: '#F9F4F4' },
  header:        { backgroundColor: '#fff', paddingHorizontal: 20, paddingBottom: 16 },
  title:         { fontSize: 26, fontWeight: '800', color: '#2D1F2D', marginBottom: 14 },
  inputRow:      { flexDirection: 'row', gap: 10 },
  input: {
    flex: 1, backgroundColor: '#F2EDF0', borderRadius: 14,
    paddingHorizontal: 16, paddingVertical: 12,
    fontSize: 15, color: '#2D1F2D',
  },
  searchBtn:     { backgroundColor: COLORS.primary, borderRadius: 14, paddingHorizontal: 16, justifyContent: 'center' },
  searchBtnText: { fontSize: 18 },
  scroll:        { flex: 1 },
  scrollContent: { padding: 20 },
  section:       { marginBottom: 24 },
  sectionTitle:  { fontSize: 18, fontWeight: '700', color: '#2D1F2D', marginBottom: 12 },
  empty:         { alignItems: 'center', marginTop: 60 },
  emptyIcon:     { fontSize: 48, marginBottom: 12 },
  emptyText:     { fontSize: 15, color: '#6B5570' },
  vaccineChip: {
    backgroundColor: '#fff', borderRadius: 12, padding: 14, marginBottom: 8,
    shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.06, shadowRadius: 4, elevation: 2,
  },
  vaccineChipText: { fontSize: 14, color: '#2D1F2D' },
});
