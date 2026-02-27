import { AppTheme, getTheme } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useWorkouts } from '@/src/context/WorkoutContext';
import { IntensityLevel, WorkoutType } from '@/src/types/workout';
import { Stack, useRouter } from 'expo-router';
import { useMemo, useState } from 'react';
import { Alert, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const WORKOUT_TYPES: WorkoutType[] = ['course', 'musculation', 'vélo', 'natation', 'yoga', 'autre'];
const INTENSITIES: IntensityLevel[] = ['faible', 'moyenne', 'élevée'];
const INTENSITY_COLOR: Record<IntensityLevel, string> = {
  faible: '#34C759',
  moyenne: '#FF9500',
  'élevée': '#FF3B30',
};
const ACTIVITY_EMOJI: Record<WorkoutType, string> = {
  course: '🏃',
  musculation: '💪',
  vélo: '🚴',
  natation: '🏊',
  yoga: '🧘',
  autre: '⚡',
};

const KEYS = [['1','2','3'],['4','5','6'],['7','8','9'],['.','0','⌫']];

export default function AddWorkoutScreen() {
  const router = useRouter();
  const { addWorkout } = useWorkouts();
  const { colorScheme } = useColorScheme();
  const isDark = colorScheme === 'dark';
  const t = getTheme(isDark);
  const styles = useMemo(() => makeStyles(t), [isDark]);

  const [typeIndex, setTypeIndex] = useState(0);
  const [intensityIndex, setIntensityIndex] = useState(1);
  const [input, setInput] = useState('');
  const [notes, setNotes] = useState('');

  const type = WORKOUT_TYPES[typeIndex];
  const intensity = INTENSITIES[intensityIndex];

  const displayValue = input === '' ? '—' : input;
  const durationNum = parseFloat(input || '0');

  const handleKey = (key: string) => {
    if (key === '⌫') {
      setInput(prev => prev.slice(0, -1));
    } else if (key === '.') {
      if (!input.includes('.')) setInput(prev => prev + '.');
    } else {
      if (input.length >= 5) return;
      setInput(prev => prev + key);
    }
  };

  const handleSave = async () => {
    if (!input || isNaN(durationNum) || durationNum <= 0) {
      Alert.alert('Erreur', 'Veuillez entrer une durée valide en minutes.');
      return;
    }
    await addWorkout({
      type,
      duration: Math.round(durationNum),
      intensity,
      date: new Date().toISOString(),
      notes,
    });
    router.back();
  };

  return (
    <SafeAreaView style={styles.root} edges={['top', 'bottom']}>
      <Stack.Screen options={{ headerShown: false }} />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.closeBtn} onPress={() => router.back()}>
          <Text style={styles.closeTxt}>✕</Text>
        </TouchableOpacity>
        <View style={styles.headerCenter}>
          <Text style={styles.headerTitle}>Nouvelle Séance</Text>
          <Text style={styles.headerSub}>Bonne séance !</Text>
        </View>
        <View style={{ width: 40 }} />
      </View>

      {/* Badge */}
      <View style={styles.badgeWrap}>
        <View style={styles.badge}>
          <Text style={styles.badgeTxt}>
            {ACTIVITY_EMOJI[type]} {type} · intensité {intensity}
          </Text>
        </View>
      </View>

      {/* Duration card */}
      <View style={styles.card}>
        <View style={styles.cardInner}>
          <Text style={styles.bigNumber}>{displayValue}</Text>
          <TouchableOpacity
            style={styles.selectorPill}
            onPress={() => setTypeIndex((typeIndex + 1) % WORKOUT_TYPES.length)}
          >
            <Text style={styles.selectorEmoji}>{ACTIVITY_EMOJI[type]}</Text>
            <Text style={styles.selectorTxt}>{type.charAt(0).toUpperCase() + type.slice(1)}</Text>
            <Text style={styles.selectorCaret}>▾</Text>
          </TouchableOpacity>
        </View>
        <Text style={styles.cardSub}>Durée en minutes</Text>
      </View>

      {/* Swap / Intensity toggle */}
      <View style={styles.swapRow}>
        <View style={styles.dividerLine} />
        <TouchableOpacity
          style={styles.swapBtn}
          onPress={() => setIntensityIndex((intensityIndex + 1) % INTENSITIES.length)}
        >
          <Text style={styles.swapIcon}>⇄</Text>
        </TouchableOpacity>
        <View style={styles.dividerLine} />
      </View>

      {/* Intensity card */}
      <View style={styles.card}>
        <View style={styles.cardInner}>
          <Text style={[styles.bigNumber, styles.bigNumberSecondary, { color: INTENSITY_COLOR[intensity] }]}>
            {intensity.charAt(0).toUpperCase() + intensity.slice(1)}
          </Text>
          <TouchableOpacity
            style={[styles.selectorPill, { backgroundColor: INTENSITY_COLOR[intensity] + '22' }]}
            onPress={() => setIntensityIndex((intensityIndex + 1) % INTENSITIES.length)}
          >
            <Text style={[styles.selectorTxt, { color: INTENSITY_COLOR[intensity] }]}>Intensité</Text>
            <Text style={[styles.selectorCaret, { color: INTENSITY_COLOR[intensity] }]}>▾</Text>
          </TouchableOpacity>
        </View>
        <Text style={styles.cardSub}>Appuyez ⇄ pour changer</Text>
      </View>

      {/* Keypad */}
      <View style={styles.keypad}>
        {KEYS.map((row, ri) => (
          <View key={ri} style={styles.keyRow}>
            {row.map(key => (
              <TouchableOpacity
                key={key}
                style={styles.key}
                onPress={() => handleKey(key)}
                activeOpacity={0.7}
              >
                <Text style={styles.keyTxt}>{key}</Text>
              </TouchableOpacity>
            ))}
          </View>
        ))}
      </View>

      {/* Save button */}
      <View style={styles.saveWrap}>
        <TouchableOpacity style={styles.saveBtn} onPress={handleSave} activeOpacity={0.85}>
          <Text style={styles.saveTxt}>Enregistrer</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

function makeStyles(t: AppTheme) {
  return StyleSheet.create({
    root: { flex: 1, backgroundColor: t.bg },
    header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 20, paddingTop: 8, paddingBottom: 12 },
    closeBtn: { width: 38, height: 38, borderRadius: 19, backgroundColor: t.closeBg, alignItems: 'center', justifyContent: 'center' },
    closeTxt: { fontSize: 16, color: t.closeTxt, fontWeight: '500' },
    headerCenter: { flex: 1, alignItems: 'center' },
    headerTitle: { fontSize: 17, fontWeight: '700', color: t.text },
    headerSub: { fontSize: 12, color: t.textMuted, marginTop: 1 },
    badgeWrap: { alignItems: 'center', marginBottom: 14 },
    badge: { backgroundColor: t.ctaBg, borderRadius: 20, paddingHorizontal: 18, paddingVertical: 8 },
    badgeTxt: { color: t.ctaTxt, fontSize: 13, fontWeight: '600' },
    card: { backgroundColor: t.card, marginHorizontal: 20, borderRadius: 20, paddingHorizontal: 20, paddingVertical: 18, shadowColor: '#000', shadowOpacity: 0.04, shadowRadius: 8, elevation: 1, marginBottom: 4 },
    cardInner: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
    bigNumber: { fontSize: 46, fontWeight: '700', color: t.text, letterSpacing: -1 },
    bigNumberSecondary: { fontSize: 32 },
    cardSub: { fontSize: 12, color: t.textMuted, marginTop: 6 },
    selectorPill: { flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: t.selectorPill, borderRadius: 20, paddingHorizontal: 14, paddingVertical: 8 },
    selectorEmoji: { fontSize: 16 },
    selectorTxt: { fontSize: 14, fontWeight: '600', color: t.text },
    selectorCaret: { fontSize: 10, color: t.textMuted },
    swapRow: { flexDirection: 'row', alignItems: 'center', marginHorizontal: 20, marginVertical: 10 },
    dividerLine: { flex: 1, height: 1, backgroundColor: t.divider },
    swapBtn: { width: 44, height: 44, borderRadius: 22, backgroundColor: t.ctaBg, alignItems: 'center', justifyContent: 'center', marginHorizontal: 12, shadowColor: '#000', shadowOpacity: 0.2, shadowRadius: 8, elevation: 4 },
    swapIcon: { fontSize: 20, color: t.ctaTxt },
    keypad: { marginHorizontal: 20, marginTop: 16, gap: 10 },
    keyRow: { flexDirection: 'row', gap: 10 },
    key: { flex: 1, backgroundColor: t.keyBg, borderRadius: 16, height: 64, alignItems: 'center', justifyContent: 'center', shadowColor: '#000', shadowOpacity: 0.04, shadowRadius: 4, elevation: 1 },
    keyTxt: { fontSize: 24, fontWeight: '400', color: t.text },
    saveWrap: { paddingHorizontal: 20, marginTop: 'auto', paddingTop: 16, paddingBottom: 8 },
    saveBtn: { backgroundColor: t.ctaBg, borderRadius: 18, paddingVertical: 18, alignItems: 'center' },
    saveTxt: { color: t.ctaTxt, fontSize: 17, fontWeight: '700' },
  });
}
