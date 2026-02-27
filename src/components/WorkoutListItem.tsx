import { AppTheme, getTheme } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Workout, WorkoutType } from '@/src/types/workout';
import { useRouter } from 'expo-router';
import React, { useMemo } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const EMOJI: Record<WorkoutType, string> = {
  course: '🏃',
  musculation: '💪',
  vélo: '🚴',
  natation: '🏊',
  yoga: '🧘',
  autre: '⚡',
};

const BG: Record<WorkoutType, string> = {
  course: '#FFE8EC',
  musculation: '#E8F0FF',
  vélo: '#E8FFF0',
  natation: '#E8F8FF',
  yoga: '#F5E8FF',
  autre: '#FFF8E8',
};

const INTENSITY_COLOR: Record<string, string> = {
  faible: '#34C759',
  moyenne: '#FF9500',
  'élevée': '#FF3B30',
};

function formatDuration(minutes: number): string {
  if (minutes < 60) return `${minutes} min`;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return m > 0 ? `${h}h ${m}m` : `${h}h`;
}

interface WorkoutListItemProps {
  workout: Workout;
}

function makeStyles(t: AppTheme) {
  return StyleSheet.create({
    row: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: t.card,
      marginHorizontal: 16,
      marginVertical: 5,
      borderRadius: 18,
      paddingVertical: 14,
      paddingHorizontal: 16,
      shadowColor: '#000',
      shadowOpacity: 0.04,
      shadowRadius: 8,
      shadowOffset: { width: 0, height: 2 },
      elevation: 1,
    },
    iconWrap: {
      width: 46,
      height: 46,
      borderRadius: 14,
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: 14,
    },
    emoji: { fontSize: 22 },
    info: { flex: 1 },
    name: { fontSize: 15, fontWeight: '600', color: t.text, marginBottom: 3 },
    time: { fontSize: 12, color: t.textMuted },
    stats: { alignItems: 'flex-end', gap: 3 },
    duration: { fontSize: 15, fontWeight: '700' },
    intensity: { fontSize: 12, color: t.textMuted, textTransform: 'capitalize' },
  });
}

export const WorkoutListItem = ({ workout }: WorkoutListItemProps) => {
  const router = useRouter();
  const { colorScheme } = useColorScheme();
  const isDark = colorScheme === 'dark';
  const t = getTheme(isDark);
  const styles = useMemo(() => makeStyles(t), [isDark]);

  const date = new Date(workout.date);
  const timeStr = date.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
  const dateStr = date.toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' });

  const label = workout.type.charAt(0).toUpperCase() + workout.type.slice(1);

  return (
    <TouchableOpacity
      style={styles.row}
      activeOpacity={0.75}
      onPress={() => router.push(`/workout/${workout.id}` as any)}
    >
      {/* Icon */}
      <View style={[styles.iconWrap, { backgroundColor: BG[workout.type] }]}>
        <Text style={styles.emoji}>{EMOJI[workout.type]}</Text>
      </View>

      {/* Info */}
      <View style={styles.info}>
        <Text style={styles.name}>{label}</Text>
        <Text style={styles.time}>{timeStr} · {dateStr}</Text>
      </View>

      {/* Stats */}
      <View style={styles.stats}>
        <Text style={[styles.duration, { color: INTENSITY_COLOR[workout.intensity] }]}>
          +{formatDuration(workout.duration)}
        </Text>
        <Text style={styles.intensity}>{workout.intensity}</Text>
      </View>
    </TouchableOpacity>
  );
};
