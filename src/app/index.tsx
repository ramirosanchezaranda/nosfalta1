import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Fonts, Palette, Radius, Spacing } from '@/constants/theme';

// Carrusel de fondo — el orden alterna clima/acción/detalle de cancha.
const SLIDES = [
  require('@/assets/images/entrada/3.jpg'),
  require('@/assets/images/entrada/5.jpg'),
  require('@/assets/images/entrada/1.jpg'),
  require('@/assets/images/entrada/4.jpg'),
  require('@/assets/images/entrada/2.jpg'),
];

const INTERVAL = 3800;

export default function EntradaScreen() {
  const router = useRouter();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setIndex((p) => (p + 1) % SLIDES.length), INTERVAL);
    return () => clearInterval(id);
  }, []);

  const enter = () => router.replace('/inicio');

  return (
    <View style={styles.root}>
      {/* fondo con cross-fade nativo de expo-image */}
      <Image
        source={SLIDES[index]}
        style={StyleSheet.absoluteFill}
        contentFit="cover"
        transition={{ duration: 900, effect: 'cross-dissolve' }}
        cachePolicy="memory-disk"
        priority="high"
      />
      {/* velo oscuro en degradé para legibilidad (robusto en todos los dispositivos) */}
      <LinearGradient
        colors={['rgba(6,10,8,0.30)', 'rgba(6,10,8,0.55)', 'rgba(6,10,8,0.94)']}
        locations={[0, 0.45, 1]}
        style={StyleSheet.absoluteFill}
      />

      <SafeAreaView style={styles.safe}>
        {/* indicador de slide */}
        <View style={styles.dots}>
          {SLIDES.map((_, i) => (
            <View key={i} style={[styles.dot, i === index && styles.dotOn]} />
          ))}
        </View>

        <View style={styles.bottom}>
          <View style={styles.brandRow}>
            <Text style={styles.brand}>nosfalta</Text>
            <View style={styles.one}>
              <Text style={styles.oneText}>1</Text>
            </View>
          </View>
          <Text style={styles.tagline}>Reservá tu cancha. Armá tu equipo.</Text>

          <TouchableOpacity style={[styles.btn, styles.btnPri]} activeOpacity={0.85} onPress={enter}>
            <Ionicons name="logo-google" size={17} color={Palette.primaryInk} />
            <Text style={styles.btnPriText}>Continuar con Google</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.btn, styles.btnGlass]} activeOpacity={0.85} onPress={enter}>
            <Ionicons name="logo-apple" size={18} color="#fff" />
            <Text style={styles.btnGlassText}>Continuar con Apple</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.btn, styles.btnGhost]} activeOpacity={0.7} onPress={enter}>
            <Text style={styles.btnGhostText}>Seguir con email</Text>
          </TouchableOpacity>

          <Text style={styles.legal}>Al continuar aceptás los términos y la política de privacidad</Text>
        </View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: Palette.bg },
  safe: { flex: 1, justifyContent: 'space-between', paddingHorizontal: Spacing.four },
  dots: { flexDirection: 'row', gap: 6, alignSelf: 'center', marginTop: Spacing.two },
  dot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: 'rgba(255,255,255,0.35)',
  },
  dotOn: { backgroundColor: Palette.primary, width: 18 },
  bottom: { paddingBottom: Spacing.four },
  brandRow: { flexDirection: 'row', alignItems: 'center', gap: 6, justifyContent: 'center' },
  brand: { color: '#fff', fontFamily: Fonts.display, fontSize: 38 },
  one: {
    backgroundColor: Palette.primary,
    borderRadius: 9,
    paddingHorizontal: 9,
    paddingVertical: 2,
  },
  oneText: { color: Palette.primaryInk, fontFamily: Fonts.display, fontSize: 30 },
  tagline: {
    color: '#EAEFEB',
    fontFamily: Fonts.body,
    fontSize: 14,
    textAlign: 'center',
    marginTop: 8,
    marginBottom: Spacing.four,
  },
  btn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 9,
    borderRadius: Radius.md,
    paddingVertical: 14,
    marginBottom: 10,
  },
  btnPri: { backgroundColor: Palette.primary },
  btnPriText: { color: Palette.primaryInk, fontFamily: Fonts.bodyBold, fontSize: 14 },
  btnGlass: { backgroundColor: 'rgba(255,255,255,0.16)' },
  btnGlassText: { color: '#fff', fontFamily: Fonts.bodyBold, fontSize: 14 },
  btnGhost: { borderWidth: 1, borderColor: 'rgba(255,255,255,0.32)' },
  btnGhostText: { color: '#EAEFEB', fontFamily: Fonts.body, fontSize: 14 },
  legal: {
    color: 'rgba(255,255,255,0.6)',
    fontFamily: Fonts.body,
    fontSize: 10,
    textAlign: 'center',
    marginTop: Spacing.two,
  },
});
