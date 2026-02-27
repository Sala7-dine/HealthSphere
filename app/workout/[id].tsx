import { AppTheme, getTheme } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useWorkouts } from '@/src/context/WorkoutContext';
import { WorkoutType } from '@/src/types/workout';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import React, { useMemo } from 'react';
import { Alert, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const EMOJI: Record<WorkoutType, string> = {
  course: '🏃', musculation: '💪', vélo: '🚴', natation: '🏊', yoga: '🧘', autre: '⚡',
};
const BG: Record<WorkoutType, string> = {
  course: '#FFE8EC', musculation: '#E8F0FF', vélo: '#E8FFF0',
  natation: '#E8F8FF', yoga: '#F5E8FF', autre: '#FFF8E8',
};
const INTENSITY_COLOR: Record<string, string> = {
  faible: '#34C759', moyenne: '#FF9500', 'élevée': '#FF3B30',
};

function formatDuration(minutes: number): string {
  if (minutes < 60) return `${minutes} min`;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return m > 0 ? `${h}h ${m}m` : `${h}h`;
}

export default function WorkoutDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { workouts, deleteWorkout } = useWorkouts();
  const { colorScheme } = useColorScheme();
  const isDark = colorScheme === 'dark';
  const t = getTheme(isDark);
  const s = useMemo(() => makeStyles(t, isDark), [isDark]);

  const workout = workouts.find((w) => w.id === id);

  if (!workout) {
    return (
      <SafeAreaView style={s.root}>
        <Stack.Screen options={{ headerShown: false }} />
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          <Text style={{ fontSize: 48 }}>🏋️</Text>
          <Text style={s.notFoundTxt}>Séance introuvable</Text>
          <TouchableOpacity style={s.backBtn} onPress={() => router.back()}>
            <Text style={s.backBtnTxt}>Retour</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  const dateObject = new Date(workout.date);
  const formattedDate = dateObject.toLocaleDateString('fr-FR', {
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric',
  });
  const timeStr = dateObject.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });

  const handleDelete = () => {
    Alert.alert(
      'Supprimer la séance',
      'Êtes-vous sûr de vouloir supprimer cette séance ? Cette action est irréversible.',
      [
        { text: 'Annuler', style: 'cancel' },
        { text: 'Supprimer', style: 'destructive', onPress: async () => { await deleteWorkout(id); router.back(); } },
      ]
    );
  };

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
        <Text style={s.headerTitle}>Détails</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={s.scroll} showsVerticalScrollIndicator={false}>

        {/* Hero card */}
        <View style={s.heroCard}>
          <View style={[s.heroIcon, { backgroundColor: BG[workout.type] }]}>
            <Text style={s.heroEmoji}>{EMOJI[workout.type]}</Text>
          </View>
          <Text style={s.heroType}>{workout.type.charAt(0).toUpperCase() + workout.type.slice(1)}</Text>
          <Text style={s.heroDate}>{formattedDate}</Text>
          <Text style={s.heroTime}>{timeStr}</Text>
        </View>

        {/* Stats row */}
        <View style={s.statsRow}>
          <View style={s.statCard}>
            <Text style={s.statEmoji}>⏱</Text>
            <Text style={s.statValue}>{formatDuration(workout.duration)}</Text>
            <Text style={s.statLabel}>Durée</Text>
          </View>
          <View style={s.statCard}>
            <Text style={s.statEmoji}>⚡</Text>
            <Text style={[s.statValue, { color: INTENSITY_COLOR[workout.intensity] }]}>
              {workout.intensity.charAt(0).toUpperCase() + workout.intensity.slice(1)}
            </Text>
            <Text style={s.statLabel}>Intensité</Text>
          </View>
          <View style={s.statCard}>
            <Text style={s.statEmoji}>🔥</Text>
            <Text style={s.statValue}>{Math.round(workout.duration * 6)}</Text>
            <Text style={s.statLabel}>kcal est.</Text>
          </View>
        </View>

        {/* Notes */}
        {workout.notes ? (
          <View style={s.card}>
            <Text style={s.cardTitle}>📝  Notes</Text>
            <Text style={s.notesText}>{workout.notes}</Text>
          </View>
        ) : null}

        {/* Metadata */}
        <View style={s.card}>
          <View style={s.metaRow}>
            <Text style={s.metaLabel}>Type</Text>
            <Text style={s.metaValue}>{workout.type.charAt(0).toUpperCase() + workout.type.slice(1)}</Text>
          </View>
          <View style={s.divider} />
          <View style={s.metaRow}>
            <Text style={s.metaLabel}>Date</Text>
            <Text style={s.metaValue}>{formattedDate}</Text>
          </View>
          <View style={s.divider} />
          <View style={s.metaRow}>
            <Text style={s.metaLabel}>Heure</Text>
            <Text style={s.metaValue}>{timeStr}</Text>
          </View>
          <View style={s.divider} />
          <View style={s.metaRow}>
            <Text style={s.metaLabel}>ID séance</Text>
            <Text style={[s.metaValue, { fontSize: 12, color: '#C7C7CC' }]}>{workout.id}</Text>
          </View>
        </View>

        {/* Delete */}
        <TouchableOpacity style={s.deleteBtn} onPress={handleDelete} activeOpacity={0.8}>
          <Text style={s.deleteTxt}>🗑  Supprimer la séance</Text>
        </TouchableOpacity>

      </ScrollView>
    </SafeAreaView>
  );
}

function makeStyles(t: AppTheme, isDark: boolean) {
  return StyleSheet.create({
    root: { flex: 1, backgroundColor: t.bg },
    blob: { position: 'absolute', borderRadius: 999, opacity: 0.45 },
    blobPink: { width: 260, height: 260, backgroundColor: t.blobPink, top: -50, right: -70 },
    blobBlue: { width: 220, height: 220, backgroundColor: t.blobBlue, top: 200, left: -70 },
    header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingTop: 8, paddingBottom: 12 },
    headerTitle: { fontSize: 18, fontWeight: '700', color: t.text },
    circleBtn: { width: 40, height: 40, borderRadius: 20, backgroundColor: t.circleBg, alignItems: 'center', justifyContent: 'center', shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 6, elevation: 2 },
    circleBtnTxt: { fontSize: 18, color: t.text, fontWeight: '500' },
    scroll: { paddingHorizontal: 20, paddingBottom: 48 },
    heroCard: { backgroundColor: t.card, borderRadius: 24, padding: 28, alignItems: 'center', marginBottom: 16, shadowColor: '#000', shadowOpacity: 0.04, shadowRadius: 12, elevation: 2 },
    heroIcon: { width: 80, height: 80, borderRadius: 24, alignItems: 'center', justifyContent: 'center', marginBottom: 14 },
    heroEmoji: { fontSize: 40 },
    heroType: { fontSize: 28, fontWeight: '700', color: t.text, marginBottom: 6, textTransform: 'capitalize' },
    heroDate: { fontSize: 14, color: t.textMuted, textTransform: 'capitalize', marginBottom: 2 },
    heroTime: { fontSize: 13, color: t.textFaint },
    statsRow: { flexDirection: 'row', gap: 10, marginBottom: 16 },
    statCard: { flex: 1, backgroundColor: t.card, borderRadius: 18, paddingVertical: 18, alignItems: 'center', shadowColor: '#000', shadowOpacity: 0.04, shadowRadius: 8, elevation: 1, gap: 4 },
    statEmoji: { fontSize: 22 },
    statValue: { fontSize: 17, fontWeight: '700', color: t.text },
    statLabel: { fontSize: 11, color: t.textMuted, fontWeight: '500' },
    card: { backgroundColor: t.card, borderRadius: 20, padding: 20, marginBottom: 16, shadowColor: '#000', shadowOpacity: 0.04, shadowRadius: 8, elevation: 1 },
    cardTitle: { fontSize: 15, fontWeight: '700', color: t.text, marginBottom: 10 },
    notesText: { fontSize: 15, color: t.text, lineHeight: 22 },
    metaRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 12 },
    metaLabel: { fontSize: 15, color: t.textMuted, fontWeight: '500' },
    metaValue: { fontSize: 15, color: t.text, fontWeight: '600', flex: 1, textAlign: 'right', textTransform: 'capitalize' },
    divider: { height: 1, backgroundColor: t.divider },
    deleteBtn: { backgroundColor: isDark ? '#2C1010' : '#FFF0F0', borderRadius: 18, paddingVertical: 18, alignItems: 'center', marginTop: 4 },
    deleteTxt: { fontSize: 16, fontWeight: '700', color: '#FF3B30' },
    notFoundTxt: { fontSize: 17, fontWeight: '600', color: t.text, marginTop: 12, marginBottom: 20 },
    backBtn: { backgroundColor: t.ctaBg, borderRadius: 14, paddingHorizontal: 28, paddingVertical: 14 },
    backBtnTxt: { color: t.ctaTxt, fontWeight: '700', fontSize: 15 },
  });
}
