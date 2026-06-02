import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, ActivityIndicator } from 'react-native';
import { useRoute } from '@react-navigation/native';
import { RouteProp } from '@react-navigation/native';
import { AttendanceStackParamList } from '../../navigation/AttendanceStack';
import { attendanceApi } from '../../api/attendanceApi';
import { DetailedSubjectAttendance } from '../../types/attendance';
import { useThemeStore } from '../../store';
import { typography } from '../../theme/typography';
import { spacing, borderRadius, shadows } from '../../theme/spacing';
import { palette } from '../../theme/colors';

const SubjectAttendanceScreen: React.FC = () => {
  const { theme } = useThemeStore();
  const route = useRoute<RouteProp<AttendanceStackParamList, 'SubjectAttendance'>>();
  const { subjectId } = route.params;

  const [data, setData] = useState<DetailedSubjectAttendance | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const result = await attendanceApi.getSubjectDetails(subjectId);
        setData(result || null);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [subjectId]);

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
        <Text style={[typography.bodyMedium, { color: palette.error[500] }]}>No data found for this subject.</Text>
      </View>
    );
  }

  return (
    <ScrollView style={{ backgroundColor: theme.background }} contentContainerStyle={styles.content}>
      
      {/* Stats Card */}
      <View style={[styles.card, { backgroundColor: theme.surface }, shadows.sm]}>
        <Text style={[typography.h2, { color: data.percentage < 75 ? palette.error[500] : palette.success[500] }]}>
          {data.percentage}%
        </Text>
        <Text style={[typography.bodyMedium, { color: theme.textSecondary }]}>
          Attended {data.attended} out of {data.total} classes
        </Text>
      </View>

      <Text style={[typography.h3, { color: theme.textPrimary, marginVertical: spacing.md }]}>Daily Logs</Text>

      {/* Logs */}
      {data.records.map((record) => (
        <View key={record.id} style={[styles.logRow, { backgroundColor: theme.surface }, shadows.sm]}>
          <View>
            <Text style={[typography.bodyMedium, { color: theme.textPrimary }]}>
              {new Date(record.date).toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' })}
            </Text>
            <Text style={[typography.micro, { color: theme.textSecondary }]}>{record.time}</Text>
          </View>
          
          <View style={[
            styles.statusBadge, 
            { backgroundColor: record.status === 'present' ? palette.success[100] : palette.error[100] }
          ]}>
            <Text style={[
              typography.captionStrong, 
              { color: record.status === 'present' ? palette.success[700] : palette.error[700] }
            ]}>
              {record.status.toUpperCase()}
            </Text>
          </View>
        </View>
      ))}

    </ScrollView>
  );
};

const styles = StyleSheet.create({
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  content: { padding: spacing.lg, paddingBottom: spacing['3xl'] },
  card: {
    padding: spacing.xl,
    borderRadius: borderRadius.xl,
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  logRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: spacing.md,
    borderRadius: borderRadius.lg,
    marginBottom: spacing.sm,
  },
  statusBadge: {
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: borderRadius.sm,
  },
});

export default SubjectAttendanceScreen;
