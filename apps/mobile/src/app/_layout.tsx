import { Tabs, useRouter } from 'expo-router';
import {
  View, Text, StyleSheet, TouchableOpacity,
  Modal, Animated, Dimensions, ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useRef, useState } from 'react';

const queryClient = new QueryClient();
const { width }   = Dimensions.get('window');

const DRAWER_ITEMS = [
  { icon: '🏠', label: 'Accueil',              route: '/' },
  { icon: '📚', label: 'Modules',              route: '/modules' },
  { icon: '🗓', label: 'Calendrier grossesse', route: '/week/1' },
  { icon: '💉', label: 'Vaccins',              route: '/vaccine' },
  { icon: '🥣', label: 'Recettes bébé',        route: '/module/nutrition' },
  { icon: '👶', label: 'Jalons bébé',          route: '/milestone/1' },
  { icon: '🔍', label: 'Recherche',            route: '/search' },
  { icon: '❤️', label: 'Favoris',              route: '/favorites' },
];

// ─── Drawer ──────────────────────────────────────────────────
function SideDrawer({ visible, onClose }: { visible: boolean; onClose: () => void }) {
  const router    = useRouter();
  const slideX    = useRef(new Animated.Value(-width * 0.78)).current;
  const bgOpacity = useRef(new Animated.Value(0)).current;

  if (visible) {
    Animated.parallel([
      Animated.spring(slideX,    { toValue: 0, tension: 65, friction: 11, useNativeDriver: true }),
      Animated.timing(bgOpacity, { toValue: 1, duration: 200, useNativeDriver: true }),
    ]).start();
  }

  const close = (cb?: () => void) =>
    Animated.parallel([
      Animated.timing(slideX,    { toValue: -width * 0.78, duration: 220, useNativeDriver: true }),
      Animated.timing(bgOpacity, { toValue: 0, duration: 180, useNativeDriver: true }),
    ]).start(() => cb?.());

  if (!visible) return null;

  const go = (route: string) => close(() => { onClose(); router.push(route as any); });

  return (
    <Modal transparent visible animationType="none" onRequestClose={() => close(onClose)}>
      {/* Overlay */}
      <Animated.View style={[dr.overlay, { opacity: bgOpacity }]}>
        <TouchableOpacity style={StyleSheet.absoluteFill} onPress={() => close(onClose)} />
      </Animated.View>

      {/* Panel */}
      <Animated.View style={[dr.panel, { transform: [{ translateX: slideX }] }]}>
        <SafeAreaView edges={['top', 'bottom']} style={{ flex: 1 }}>

          <View style={dr.header}>
            <View style={dr.avatar}><Text style={{ fontSize: 28 }}>🤰</Text></View>
            <View style={{ flex: 1 }}>
              <Text style={dr.name}>Santé Maman & Bébé</Text>
              <Text style={dr.sub}>Guide complet · FR / EN</Text>
            </View>
            <TouchableOpacity style={dr.closeBtn} onPress={() => close(onClose)}>
              <Text style={{ color: '#6B5570', fontSize: 15 }}>✕</Text>
            </TouchableOpacity>
          </View>

          <View style={dr.sep} />

          <ScrollView showsVerticalScrollIndicator={false}>
            {DRAWER_ITEMS.map((item, i) => (
              <TouchableOpacity key={i} style={dr.item} onPress={() => go(item.route)} activeOpacity={0.65}>
                <View style={dr.itemIcon}><Text style={{ fontSize: 20 }}>{item.icon}</Text></View>
                <Text style={dr.itemLabel}>{item.label}</Text>
                <Text style={{ fontSize: 18, color: '#D0C0D0' }}>›</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          <View style={dr.sep} />
          <Text style={dr.version}>v1.0.0</Text>
        </SafeAreaView>
      </Animated.View>
    </Modal>
  );
}

// ─── Tab icon helper ─────────────────────────────────────────
const TabIcon = ({ emoji, focused }: { emoji: string; focused: boolean }) => (
  <View style={{ alignItems: 'center', paddingTop: 2 }}>
    <Text style={{ fontSize: 22, opacity: focused ? 1 : 0.45 }}>{emoji}</Text>
    {focused && <View style={{ width: 4, height: 4, borderRadius: 2, backgroundColor: '#E8707A', marginTop: 3 }} />}
  </View>
);

// ─── Root Layout ─────────────────────────────────────────────
export default function RootLayout() {
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <QueryClientProvider client={queryClient}>
      <SideDrawer visible={drawerOpen} onClose={() => setDrawerOpen(false)} />

      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarStyle: tb.bar,
          tabBarActiveTintColor: '#E8707A',
          tabBarInactiveTintColor: '#A894A8',
          tabBarLabelStyle: tb.label,
        }}
      >
        <Tabs.Screen
          name="index"
          options={{
            title: 'Accueil',
            tabBarIcon: ({ focused }) => <TabIcon emoji="🏠" focused={focused} />,
          }}
        />

        <Tabs.Screen
          name="modules"
          options={{
            title: 'Modules',
            tabBarIcon: ({ focused }) => <TabIcon emoji="📚" focused={focused} />,
          }}
        />

        <Tabs.Screen
          name="week/[number]"
          options={{
            title: 'Grossesse',
            tabBarIcon: ({ focused }) => <TabIcon emoji="🗓" focused={focused} />,
          }}
        />

        {/* Bouton Menu — tabBarButton sans href */}
        <Tabs.Screen
          name="search"
          options={{
            tabBarButton: () => (
              <TouchableOpacity style={tb.menuBtn} onPress={() => setDrawerOpen(true)} activeOpacity={0.7}>
                <View style={tb.burger}>
                  <View style={tb.line} />
                  <View style={[tb.line, { width: 16 }]} />
                  <View style={tb.line} />
                </View>
                <Text style={tb.menuLabel}>Menu</Text>
              </TouchableOpacity>
            ),
          }}
        />

        {/* Écrans cachés */}
        <Tabs.Screen name="favorites"         options={{ href: null }} />
        <Tabs.Screen name="module/[slug]"     options={{ href: null }} />
        <Tabs.Screen name="article/[id]"      options={{ href: null }} />
        <Tabs.Screen name="vaccine/index"     options={{ href: null }} />
        <Tabs.Screen name="milestone/[month]" options={{ href: null }} />
        <Tabs.Screen name="recipe/[id]"       options={{ href: null }} />
      </Tabs>
    </QueryClientProvider>
  );
}

// ─── Styles ──────────────────────────────────────────────────
const tb = StyleSheet.create({
  bar: {
    backgroundColor: '#FFFFFF',
    borderTopColor: '#EAE0EA',
    borderTopWidth: 0.5,
    height: 68,
    paddingBottom: 8,
    paddingTop: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -3 },
    shadowOpacity: 0.06,
    shadowRadius: 12,
    elevation: 16,
  },
  label:     { fontSize: 11, fontWeight: '600', marginTop: 1 },
  menuBtn:   { flex: 1, alignItems: 'center', justifyContent: 'center', paddingVertical: 4 },
  burger:    { gap: 4, alignItems: 'flex-start', marginBottom: 3 },
  line:      { width: 22, height: 2.5, borderRadius: 2, backgroundColor: '#A894A8' },
  menuLabel: { fontSize: 11, fontWeight: '600', color: '#A894A8' },
});

const dr = StyleSheet.create({
  overlay: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(0,0,0,0.45)' },
  panel: {
    position: 'absolute', top: 0, left: 0, bottom: 0,
    width: width * 0.78, backgroundColor: '#FFFFFF',
    shadowColor: '#000', shadowOffset: { width: 6, height: 0 },
    shadowOpacity: 0.18, shadowRadius: 20, elevation: 24,
  },
  header:   { flexDirection: 'row', alignItems: 'center', gap: 14, paddingHorizontal: 20, paddingTop: 14, paddingBottom: 18 },
  avatar:   { width: 54, height: 54, borderRadius: 27, backgroundColor: '#FDE8EA', justifyContent: 'center', alignItems: 'center' },
  name:     { fontSize: 15, fontWeight: '700', color: '#2D1F2D' },
  sub:      { fontSize: 12, color: '#A894A8', marginTop: 2 },
  closeBtn: { width: 32, height: 32, borderRadius: 16, backgroundColor: '#F2EDF0', justifyContent: 'center', alignItems: 'center' },
  sep:      { height: 0.5, backgroundColor: '#EAE0EA', marginHorizontal: 20, marginVertical: 4 },
  item:     { flexDirection: 'row', alignItems: 'center', gap: 16, paddingHorizontal: 20, paddingVertical: 13 },
  itemIcon: { width: 42, height: 42, borderRadius: 13, backgroundColor: '#F2EDF0', justifyContent: 'center', alignItems: 'center' },
  itemLabel:{ flex: 1, fontSize: 15, fontWeight: '500', color: '#2D1F2D' },
  version:  { fontSize: 12, color: '#C8B8C8', textAlign: 'center', paddingVertical: 12 },
});