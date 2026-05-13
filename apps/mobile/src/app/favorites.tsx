import React from 'react';
import { View, Text, ScrollView, StyleSheet, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useAppStore } from '../store';
import { ArticleCard } from '../components/article/ArticleCard';

const MOCK_ARTICLES: Record<number, any> = {
  10: { id: 10, type: 'week', weekNumber: 8, coverImageUrl: 'https://images.unsplash.com/photo-1590650153855-d9e808231d41?w=400', readingTimeMin: 5, translation: { title: 'Semaine 8 de grossesse', summary: 'Le fœtus mesure environ 1,6 cm.' } },
  11: { id: 11, type: 'article', coverImageUrl: 'https://images.unsplash.com/photo-1609220136736-443140cffec6?w=400', readingTimeMin: 6, translation: { title: 'Nausées matinales', summary: 'Comment gérer les nausées du premier trimestre.' } },
};

export default function FavoritesScreen() {
  const router   = useRouter();
  const favorites = useAppStore(s => s.favorites);

  const articles = favorites.map(id => MOCK_ARTICLES[id]).filter(Boolean);

  return (
    <View style={styles.root}>
      <StatusBar barStyle="dark-content" />
      <SafeAreaView edges={['top']} style={styles.header}>
        <Text style={styles.title}>Mes favoris</Text>
        <Text style={styles.sub}>{favorites.length} article(s) sauvegardé(s)</Text>
      </SafeAreaView>

      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent}>
        {articles.length === 0 ? (
          <View style={styles.empty}>
            <Text style={styles.emptyIcon}>🤍</Text>
            <Text style={styles.emptyTitle}>Aucun favori</Text>
            <Text style={styles.emptyText}>Appuyez sur ❤️ dans un article pour le sauvegarder ici.</Text>
          </View>
        ) : (
          articles.map(a => (
            <ArticleCard key={a.id} article={a} onPress={() => router.push(`/article/${a.id}`)} />
          ))
        )}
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
  empty:         { alignItems: 'center', marginTop: 80 },
  emptyIcon:     { fontSize: 52, marginBottom: 16 },
  emptyTitle:    { fontSize: 18, fontWeight: '700', color: '#2D1F2D', marginBottom: 8 },
  emptyText:     { fontSize: 14, color: '#6B5570', textAlign: 'center', lineHeight: 22 },
});
