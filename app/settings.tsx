import { AppTheme, getTheme } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useRouter } from 'expo-router';
import { Stack } from 'expo-router';
import { useMemo } from 'react';
import { StyleSheet, Switch, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const VERSION = '1.0.0';

export default function SettingsScreen() {
  const { colorScheme, setColorScheme } = useColorScheme();
  const router = useRouter();
  const isDark = colorScheme === 'dark';
  const t = getTheme(isDark);
  const s = useMemo(() => makeStyles(t), [isDark]);

  return (
    <SafeAreaView style={s.root}>
      <Stack.Screen options={{ headerShown: false }} />

      {/* Blobs */}
      <View style={[s.blob, s.blobPink]} />
      <View style={[s.blob, s.blobBlue]} />

      {/* Header */}
      <View style={s.header}>
        <TouchableOpacity style={s.circleBtn} onPress={() => router.back()}>
          <Text style={s.circleBtnTxt}>←</Text>
        </TouchableOpacity>
        <Text style={s.headerTitle}>Paramètres</Text>
        <View style={{ width: 40 }} />
      </View>

      {/* Section: Affichage */}
      <View style={s.section}>
        <Text style={s.sectionLabel}>AFFICHAGE</Text>
        <View style={s.card}>
          <View style={s.settingRow}>
            <View style={[s.settingIcon, { backgroundColor: isDark ? '#2C2C2E' : '#FFF8E1' }]}>
              <Text style={s.settingEmoji}>{isDark ? '🌙' : '☀️'}</Text>
            </View>
            <View style={s.settingInfo}>
              <Text style={s.settingTitle}>Mode Sombre</Text>
              <Text style={s.settingSub}>{isDark ? 'Activé' : 'Désactivé'}</Text>
            </View>
            <Switch
              value={isDark}
              onValueChange={(v) => setColorScheme(v ? 'dark' : 'light')}
              trackColor={{ false: t.divider, true: t.ctaBg }}
              thumbColor={t.ctaTxt}
            />
          </View>
        </View>
      </View>

      {/* Section: Application */}
      <View style={s.section}>
        <Text style={s.sectionLabel}>APPLICATION</Text>
        <View style={s.card}>
          <View style={s.settingRow}>
            <View style={[s.settingIcon, { backgroundColor: '#E8F0FF' }]}>
              <Text style={s.settingEmoji}>💪</Text>
            </View>
            <View style={s.settingInfo}>
              <Text style={s.settingTitle}>HealthSphere</Text>
              <Text style={s.settingSub}>Version {VERSION}</Text>
            </View>
          </View>
          <View style={s.divider} />
          <View style={s.settingRow}>
            <View style={[s.settingIcon, { backgroundColor: '#E8FFF0' }]}>
              <Text style={s.settingEmoji}>📊</Text>
            </View>
            <View style={s.settingInfo}>
              <Text style={s.settingTitle}>Suivi de performance</Text>
              <Text style={s.settingSub}>Activité, durée, intensité</Text>
            </View>
          </View>
          <View style={s.divider} />
          <View style={s.settingRow}>
            <View style={[s.settingIcon, { backgroundColor: '#FFF8E8' }]}>
              <Text style={s.settingEmoji}>🔒</Text>
            </View>
            <View style={s.settingInfo}>
              <Text style={s.settingTitle}>Données locales</Text>
              <Text style={s.settingSub}>Stockées sur votre appareil</Text>
            </View>
          </View>
        </View>
      </View>

    </SafeAreaView>
  );
}

function makeStyles(t: AppTheme) {
  return StyleSheet.create({
    root: { flex: 1, backgroundColor: t.bg },
    blob: { position: 'absolute', borderRadius: 999, opacity: 0.45 },
    blobPink: { width: 260, height: 260, backgroundColor: t.blobPink, top: -50, right: -70 },
    blobBlue: { width: 220, height: 220, backgroundColor: t.blobBlue, top: 200, left: -70 },
    header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingTop: 8, paddingBottom: 12 },
    headerTitle: { fontSize: 18, fontWeight: '700', color: t.text },
    circleBtn: { width: 40, height: 40, borderRadius: 20, backgroundColor: t.circleBg, alignItems: 'center', justifyContent: 'center', shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 6, elevation: 2 },
    circleBtnTxt: { fontSize: 18, color: t.text, fontWeight: '500' },
    section: { paddingHorizontal: 20, marginTop: 20 },
    sectionLabel: { fontSize: 12, fontWeight: '700', color: t.textMuted, letterSpacing: 0.8, marginBottom: 10, marginLeft: 4 },
    card: { backgroundColor: t.card, borderRadius: 20, paddingHorizontal: 16, shadowColor: '#000', shadowOpacity: 0.04, shadowRadius: 8, elevation: 1 },
    settingRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 14, gap: 14 },
    settingIcon: { width: 40, height: 40, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
    settingEmoji: { fontSize: 20 },
    settingInfo: { flex: 1 },
    settingTitle: { fontSize: 15, fontWeight: '600', color: t.text },
    settingSub: { fontSize: 12, color: t.textMuted, marginTop: 2 },
    divider: { height: 1, backgroundColor: t.divider, marginLeft: 54 },
  });
}

