import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, ActivityIndicator } from 'react-native';
import { attendanceApi } from '../../api/attendanceApi';
import { DailyAttendanceRecord } from '../../types/attendance';
import { useThemeStore } from '../../store';
import { typography } from '../../theme/typography';
import { spacing, borderRadius, shadows } from '../../theme/spacing';
import { palette } from '../../theme/colors';

const AttendanceDetailsScreen: React.FC = () => {
  const { theme } = useThemeStore();
  const [data, setData] = useState<DailyAttendanceRecord[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const result = await attendanceApi.getRecentRecords();
        setData(result);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) {
    return (
      <View style={[styles.center, { backgroundColor: theme.background }]}>
        <ActivityIndicator size="large" color={palette.primary[500]} />
      </View>
    );
  }

  if (data.length === 0) {
    return (
      <View style={[styles.center, { backgroundColor: theme.background }]}>
        <Text style={[typography.bodyMedium, { color: theme.textSecondary }]}>No recent attendance records found.</Text>
      </View>
    );
  }

  return (
    <ScrollView style={{ backgroundColor: theme.background }} contentContainerStyle={styles.content}>
      
      {/* Logs */}
      {data.map((record) => (
        <View key={record.id} style={[styles.logRow, { backgroundColor: theme.surface }, shadows.sm]}>
          <View style={styles.leftCol}>
            <Text style={[typography.bodyMedium, { color: theme.textPrimary }]}>
              {record.subjectName}
            </Text>
            <Text style={[typography.micro, { color: theme.textSecondary, marginTop: 2 }]}>
              {new Date(record.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })} • {record.time}
            </Text>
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
  logRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: spacing.md,
    borderRadius: borderRadius.lg,
    marginBottom: spacing.sm,
  },
  leftCol: {
    flex: 1,
    paddingRight: spacing.md,
  },
  statusBadge: {
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: borderRadius.sm,
  },
});

export default AttendanceDetailsScreen;
