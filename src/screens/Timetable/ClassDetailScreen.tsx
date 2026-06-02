import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, ActivityIndicator } from 'react-native';
import { useRoute } from '@react-navigation/native';
import { RouteProp } from '@react-navigation/native';
import { TimetableStackParamList } from '../../navigation/TimetableStack';
import { timetableApi } from '../../api/timetableApi';
import { ClassDetail } from '../../types/timetable';
import { useThemeStore } from '../../store';
import { typography } from '../../theme/typography';
import { spacing, borderRadius, shadows } from '../../theme/spacing';
import { palette } from '../../theme/colors';

const ClassDetailScreen: React.FC = () => {
  const { theme } = useThemeStore();
  const route = useRoute<RouteProp<TimetableStackParamList, 'ClassDetail'>>();
  const { classId } = route.params;

  const [data, setData] = useState<ClassDetail | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const result = await timetableApi.getClassDetails(classId);
        setData(result || null);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [classId]);

  if (loading) {
    return (
      <View style={[styles.center, { backgroundColor: theme.background }]}>
        <ActivityIndicator size="large" color={palette.primary[500]} />
      </View>
    );
  }

  if (!data) {
    return (
      <View style={[styles.center, { backgroundColor: theme.background }]}>
        <Text style={[typography.bodyMedium, { color: palette.error[500] }]}>Class details not found.</Text>
      </View>
    );
  }

  return (
    <ScrollView style={{ backgroundColor: theme.background }} contentContainerStyle={styles.content}>
      
      {/* Header Info */}
      <View style={[styles.card, { backgroundColor: theme.surface }, shadows.sm]}>
        <View style={styles.badgeRow}>
          <View style={[styles.badge, { backgroundColor: data.isLab ? palette.warning[100] : palette.info[100] }]}>
            <Text style={[typography.micro, { color: data.isLab ? palette.warning[700] : palette.info[700] }]}>
              {data.isLab ? 'Laboratory' : 'Lecture'}
            </Text>
          </View>
        </View>
        
        <Text style={[typography.h2, { color: theme.textPrimary, marginVertical: spacing.sm }]}>
          {data.subject}
        </Text>
        <Text style={[typography.bodyMedium, { color: palette.primary[600] }]}>
          🕒 {data.time}
        </Text>
      </View>

      {/* Faculty Info */}
      <Text style={[typography.h3, { color: theme.textPrimary, marginVertical: spacing.md }]}>Faculty Details</Text>
      <View style={[styles.card, { backgroundColor: theme.surface }, shadows.sm]}>
        <Text style={[typography.h4, { color: theme.textPrimary }]}>{data.faculty}</Text>
        <Text style={[typography.bodyMedium, { color: theme.textSecondary, marginTop: spacing.xs }]}>
          📧 {data.facultyEmail}
        </Text>
      </View>

      {/* Location */}
      <Text style={[typography.h3, { color: theme.textPrimary, marginVertical: spacing.md }]}>Location</Text>
      <View style={[styles.card, { backgroundColor: theme.surface }, shadows.sm]}>
        <Text style={[typography.bodyMedium, { color: theme.textPrimary }]}>📍 {data.room}</Text>
      </View>

      {/* Syllabus */}
      <Text style={[typography.h3, { color: theme.textPrimary, marginVertical: spacing.md }]}>Topic for Today</Text>
      <View style={[styles.card, { backgroundColor: theme.surface }, shadows.sm]}>
        <Text style={[typography.bodyMedium, { color: theme.textSecondary, lineHeight: 22 }]}>
          {data.syllabusTopic}
        </Text>
      </View>

    </ScrollView>
  );
};

const styles = StyleSheet.create({
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  content: { padding: spacing.lg, paddingBottom: spacing['3xl'] },
  card: {
    padding: spacing.lg,
    borderRadius: borderRadius.lg,
  },
  badgeRow: {
    flexDirection: 'row',
  },
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: borderRadius.sm,
  },
});

export default ClassDetailScreen;
