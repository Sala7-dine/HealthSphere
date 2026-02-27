import { MaterialCommunityIcons } from '@expo/vector-icons';
import { AppTheme, getTheme } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Link, useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React, { useMemo } from 'react';
import { FlatList, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useWorkouts } from '@/src/context/WorkoutContext';
import { Workout, WorkoutType } from '@/src/types/workout';
import { WorkoutListItem } from '@/src/components/WorkoutListItem';

const ACTIVITY_ICONS: Record<WorkoutType, string> = {
  course: '🏃',
  musculation: '💪',
  vélo: '🚴',
  natation: '🏊',
  yoga: '🧘',
  autre: '⚡',
};

function formatDuration(minutes: number): string {
  if (minutes < 60) return `${minutes}min`;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return m > 0 ? `${h}h ${m}m` : `${h}h`;
}

export default function HomeScreen() {
  const router = useRouter();
  const { workouts } = useWorkouts();
  const { colorScheme } = useColorScheme();
  const isDark = colorScheme === 'dark';
  const t = getTheme(isDark);
  const styles = useMemo(() => makeStyles(t), [isDark]);

  // Compute per-type totals for the pills
  const activityStats = useMemo(() => {
    const map: Partial<Record<WorkoutType, number>> = {};
    workouts.forEach(w => { map[w.type] = (map[w.type] ?? 0) + w.duration; });
    return map;
  }, [workouts]);

  const activeTypes = Object.keys(activityStats) as WorkoutType[];

  // Week total
  const weekTotal = useMemo(() => {
    const now = new Date();
    const weekStart = new Date(now);
    weekStart.setDate(now.getDate() - now.getDay());
    weekStart.setHours(0, 0, 0, 0);
    return workouts
      .filter(w => new Date(w.date) >= weekStart)
      .reduce((sum, w) => sum + w.duration, 0);
  }, [workouts]);

  const recentWorkouts = workouts.slice(0, 10);

  return (
    <SafeAreaView style={styles.root}>
      <StatusBar style={t.statusBar} />

      {/* Decorative background blobs */}
      <View style={[styles.blob, styles.blobPink]} />
      <View style={[styles.blob, styles.blobBlue]} />

      <FlatList
        data={recentWorkouts}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }: { item: Workout }) => <WorkoutListItem workout={item} />}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={
          <>
            {/* ── Header ── */}
            <View style={styles.header}>
              <TouchableOpacity style={styles.avatarBtn}>
                <MaterialCommunityIcons name="account-outline" size={22} color={t.text} />
              </TouchableOpacity>
              <Text style={styles.headerTitle}>HealthSphere</Text>
              <Link href="/settings" asChild>
                <TouchableOpacity style={styles.iconBtn}>
                  <MaterialCommunityIcons name="tune-variant" size={22} color={t.text} />
                </TouchableOpacity>
              </Link>
            </View>

            {/* ── Activity pills ── */}
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.pillsScroll} contentContainerStyle={styles.pillsContent}>
              {activeTypes.length === 0 ? (
                <View style={styles.pill}>
                  <Text style={styles.pillEmoji}>⚡</Text>
                  <View>
                    <Text style={styles.pillType}>Aucune</Text>
                    <Text style={styles.pillStat}>0 min</Text>
                  </View>
                </View>
              ) : (
                activeTypes.map(type => (
                  <View key={type} style={styles.pill}>
                    <Text style={styles.pillEmoji}>{ACTIVITY_ICONS[type]}</Text>
                    <View>
                      <Text style={styles.pillType}>{type.charAt(0).toUpperCase() + type.slice(1)}</Text>
                      <Text style={styles.pillStat}>{formatDuration(activityStats[type]!)}</Text>
                    </View>
                  </View>
                ))
              )}
              <TouchableOpacity style={[styles.pill, styles.pillAdd]} onPress={() => router.push('/add-workout')}>
                <Text style={styles.pillAddIcon}>＋</Text>
              </TouchableOpacity>
            </ScrollView>

            {/* ── Hero stats ── */}
            <View style={styles.heroCard}>
              <Text style={styles.heroLabel}>Cette semaine</Text>
              <Text style={styles.heroValue}>{weekTotal === 0 ? '—' : formatDuration(weekTotal)}</Text>
              <Text style={styles.heroSub}>{workouts.length} séance{workouts.length !== 1 ? 's' : ''} au total</Text>
            </View>

            {/* ── Actions ── */}
            <View style={styles.actions}>
              <TouchableOpacity style={[styles.actionBtn, styles.actionBtnDark]} onPress={() => router.push('/add-workout')}>
                <MaterialCommunityIcons name="plus" size={24} color={t.ctaTxt} />
                <Text style={[styles.actionLabel, { color: t.ctaTxt }]}>Ajouter</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.actionBtn}>
                <MaterialCommunityIcons name="chart-timeline-variant" size={24} color={t.text} />
                <Text style={styles.actionLabel}>Stats</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.actionBtn}>
                <MaterialCommunityIcons name="history" size={24} color={t.text} />
                <Text style={styles.actionLabel}>Historique</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.actionBtn}>
                <MaterialCommunityIcons name="dots-horizontal" size={24} color={t.text} />
                <Text style={styles.actionLabel}>Plus</Text>
              </TouchableOpacity>
            </View>

            {/* ── Section header ── */}
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Séances récentes</Text>
              <TouchableOpacity style={styles.viewAllBtn}>
                <Text style={styles.viewAllText}>Voir tout</Text>
              </TouchableOpacity>
            </View>
          </>
        }
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyEmoji}>🏋️</Text>
            <Text style={styles.emptyText}>Aucune séance enregistrée</Text>
            <Text style={styles.emptySub}>Commencez par ajouter votre première séance !</Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

function makeStyles(t: AppTheme) {
  return StyleSheet.create({
    root: { flex: 1, backgroundColor: t.bg },
    blob: { position: 'absolute', borderRadius: 999, opacity: 0.45 },
    blobPink: { width: 280, height: 280, backgroundColor: t.blobPink, top: -60, right: -80 },
    blobBlue: { width: 240, height: 240, backgroundColor: t.blobBlue, top: 180, left: -80 },
    listContent: { paddingBottom: 40 },
    header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingTop: 8, paddingBottom: 12 },
    headerTitle: { fontSize: 18, fontWeight: '700', color: t.text },
    avatarBtn: { width: 40, height: 40, borderRadius: 20, backgroundColor: t.circleBg, alignItems: 'center', justifyContent: 'center', shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 6, elevation: 2 },
    iconBtn: { width: 40, height: 40, borderRadius: 20, backgroundColor: t.circleBg, alignItems: 'center', justifyContent: 'center', shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 6, elevation: 2 },
    pillsScroll: { marginBottom: 4 },
    pillsContent: { paddingHorizontal: 20, gap: 10, paddingVertical: 4 },
    pill: { flexDirection: 'row', alignItems: 'center', gap: 10, backgroundColor: t.pillBg, borderRadius: 18, paddingHorizontal: 16, paddingVertical: 12, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 8, elevation: 2 },
    pillAdd: { paddingHorizontal: 18, justifyContent: 'center' },
    pillEmoji: { fontSize: 22 },
    pillAddIcon: { fontSize: 22, color: t.text, fontWeight: '300' },
    pillType: { fontSize: 13, fontWeight: '600', color: t.text },
    pillStat: { fontSize: 12, color: t.textMuted, marginTop: 1 },
    heroCard: { marginHorizontal: 20, marginTop: 16, marginBottom: 4, alignItems: 'center', paddingVertical: 28 },
    heroLabel: { fontSize: 14, color: t.textMuted, marginBottom: 6, letterSpacing: 0.2 },
    heroValue: { fontSize: 56, fontWeight: '700', color: t.text, letterSpacing: -1 },
    heroSub: { fontSize: 13, color: t.textMuted, marginTop: 6 },
    actions: { flexDirection: 'row', marginHorizontal: 20, marginTop: 8, marginBottom: 8, gap: 10 },
    actionBtn: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: t.actionBg, borderRadius: 18, paddingVertical: 14, gap: 6, shadowColor: '#000', shadowOpacity: 0.04, shadowRadius: 6, elevation: 1 },
    actionBtnDark: { backgroundColor: t.ctaBg },
    actionLabel: { fontSize: 11, fontWeight: '600', color: t.actionTxt },
    sectionHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, marginTop: 12, marginBottom: 6 },
    sectionTitle: { fontSize: 18, fontWeight: '700', color: t.text },
    viewAllBtn: { backgroundColor: t.viewAllBg, borderRadius: 20, paddingHorizontal: 14, paddingVertical: 6, borderWidth: 1, borderColor: t.viewAllBorder },
    viewAllText: { fontSize: 13, color: t.text, fontWeight: '500' },
    emptyContainer: { alignItems: 'center', paddingTop: 60, paddingHorizontal: 32 },
    emptyEmoji: { fontSize: 52, marginBottom: 12 },
    emptyText: { fontSize: 17, fontWeight: '600', color: t.text, marginBottom: 8 },
    emptySub: { fontSize: 14, color: t.textMuted, textAlign: 'center', lineHeight: 20 },
  });
}