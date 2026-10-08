import { Ionicons } from '@expo/vector-icons';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Fonts, Palette, Radius, Spacing } from '@/constants/theme';

type Court = {
  id: string;
  name: string;
  kind: 'f5' | 'f7';
  rating: number;
  distanceKm: number;
  price: number;
};

const NEARBY: Court[] = [
  { id: '1', name: 'El Potrero F7', kind: 'f7', rating: 4.6, distanceKm: 2.0, price: 25000 },
  { id: '2', name: 'Sarmiento F5', kind: 'f5', rating: 4.9, distanceKm: 2.4, price: 17500 },
];

const money = (n: number) => '$' + n.toLocaleString('es-AR');

export default function InicioScreen() {
  return (
    <View style={styles.root}>
      <SafeAreaView edges={['top']} style={styles.safe}>
        <ScrollView
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}>
          {/* barra superior */}
          <View style={styles.topRow}>
            <View style={styles.rowCenter}>
              <Ionicons name="location" size={16} color={Palette.primary} />
              <Text style={styles.location}>Palermo</Text>
              <Ionicons name="chevron-down" size={13} color={Palette.textMuted} />
            </View>
            <TouchableOpacity style={styles.iconBtn}>
              <Ionicons name="notifications-outline" size={18} color={Palette.textMuted} />
            </TouchableOpacity>
          </View>

          <Text style={styles.greeting}>Hola, Ramiro</Text>

          {/* buscador */}
          <TouchableOpacity style={styles.searchBar} activeOpacity={0.8}>
            <Ionicons name="search" size={18} color={Palette.textMuted} />
            <Text style={styles.searchText}>Buscar cancha o complejo</Text>
          </TouchableOpacity>

          {/* chips */}
          <View style={styles.chipsRow}>
            <View style={[styles.chip, styles.chipOn]}>
              <Text style={styles.chipOnText}>Fútbol 5</Text>
            </View>
            <View style={styles.chip}>
              <Text style={styles.chipText}>Fútbol 7</Text>
            </View>
            <View style={styles.chip}>
              <Text style={styles.chipText}>Cerca</Text>
            </View>
          </View>

          {/* próximo partido */}
          <Text style={styles.label}>Tu próximo partido</Text>
          <TouchableOpacity style={[styles.card, styles.nextCard]} activeOpacity={0.85}>
            <View style={{ flex: 1 }}>
              <Text style={styles.cardTitle}>La Redonda F5</Text>
              <View style={[styles.rowCenter, { marginTop: 3 }]}>
                <Ionicons name="time-outline" size={12} color={Palette.textMuted} />
                <Text style={styles.cardMeta}>  Hoy 20:00 · confirmado</Text>
              </View>
            </View>
            <Ionicons name="chevron-forward" size={18} color={Palette.primary} />
          </TouchableOpacity>

          {/* canchas cerca */}
          <Text style={styles.label}>Canchas cerca</Text>
          {NEARBY.map((c) => (
            <TouchableOpacity key={c.id} style={[styles.card, styles.courtCard]} activeOpacity={0.85}>
              <View style={[styles.thumb, { backgroundColor: c.kind === 'f7' ? '#2A2A17' : '#20301F' }]}>
                <Ionicons
                  name="football"
                  size={22}
                  color={c.kind === 'f7' ? Palette.amber : Palette.primary}
                />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.cardTitle}>{c.name}</Text>
                <View style={[styles.rowCenter, { marginTop: 2 }]}>
                  <Ionicons name="star" size={11} color={Palette.amber} />
                  <Text style={styles.cardMeta}>
                    {'  '}
                    {c.rating} · {c.distanceKm} km
                  </Text>
                </View>
              </View>
              <Text style={styles.price}>{money(c.price)}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: Palette.bg },
  safe: { flex: 1 },
  content: { paddingHorizontal: Spacing.three, paddingBottom: Spacing.five },
  rowCenter: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: Spacing.two,
  },
  location: { color: Palette.text, fontFamily: Fonts.bodyBold, fontSize: 14 },
  iconBtn: {
    width: 34,
    height: 34,
    borderRadius: Radius.sm,
    backgroundColor: Palette.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  greeting: {
    color: Palette.text,
    fontFamily: Fonts.display,
    fontSize: 26,
    marginTop: Spacing.one,
    marginBottom: Spacing.two,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
    backgroundColor: Palette.surface,
    borderRadius: Radius.lg,
    paddingHorizontal: Spacing.three,
    paddingVertical: 13,
  },
  searchText: { color: Palette.textMuted, fontFamily: Fonts.body, fontSize: 14 },
  chipsRow: { flexDirection: 'row', gap: 8, marginTop: Spacing.three },
  chip: {
    backgroundColor: Palette.surfaceElevated,
    borderRadius: Radius.pill,
    paddingHorizontal: 14,
    paddingVertical: 7,
  },
  chipOn: { backgroundColor: Palette.primary },
  chipText: { color: Palette.textMuted, fontFamily: Fonts.body, fontSize: 12 },
  chipOnText: { color: Palette.primaryInk, fontFamily: Fonts.bodyBold, fontSize: 12 },
  label: {
    color: Palette.textMuted,
    fontFamily: Fonts.body,
    fontSize: 12,
    marginTop: Spacing.four,
    marginBottom: Spacing.two,
  },
  card: { backgroundColor: Palette.surface, borderRadius: Radius.lg, padding: Spacing.three },
  nextCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#132218',
  },
  courtCard: { flexDirection: 'row', alignItems: 'center', gap: 11, marginBottom: 9 },
  thumb: {
    width: 46,
    height: 46,
    borderRadius: Radius.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardTitle: { color: Palette.text, fontFamily: Fonts.bodyBold, fontSize: 14 },
  cardMeta: { color: Palette.textMuted, fontFamily: Fonts.body, fontSize: 11 },
  price: { color: Palette.primary, fontFamily: Fonts.bodyBold, fontSize: 15 },
});
