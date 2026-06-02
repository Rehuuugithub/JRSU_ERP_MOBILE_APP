import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, ActivityIndicator } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AttendanceStackParamList } from '../../navigation/AttendanceStack';
import { attendanceApi } from '../../api/attendanceApi';
import { AttendanceSummary, AttendanceAlert } from '../../types/attendance';
import { useThemeStore } from '../../store';
import { typography } from '../../theme/typography';
import { spacing, borderRadius, shadows } from '../../theme/spacing';
import { palette } from '../../theme/colors';

const AttendanceSummaryScreen: React.FC = () => {
  const { theme } = useThemeStore();
  const navigation = useNavigation<NativeStackNavigationProp<AttendanceStackParamList>>();

  const [summary, setSummary] = useState<AttendanceSummary | null>(null);
  const [alerts, setAlerts] = useState<AttendanceAlert[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [sumRes, alertRes] = await Promise.all([
          attendanceApi.getSummary(),
          attendanceApi.getAlerts()
        ]);
        setSummary(sumRes);
        setAlerts(alertRes);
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

  return (
    <ScrollView style={{ backgroundColor: theme.background }} contentContainerStyle={styles.content}>
      
      {/* Alerts */}
      {alerts.length > 0 && (
        <View style={styles.alertContainer}>
          {alerts.map(alert => (
            <View key={alert.id} style={[styles.alertBox, { backgroundColor: palette.error[100] }]}>
              <Text style={[typography.bodyMedium, { color: palette.error[700] }]}>⚠️ {alert.message}</Text>
            </View>
          ))}
        </View>
      )}

      {/* Overall Summary */}
      <View style={[styles.card, { backgroundColor: theme.surface, alignItems: 'center' }, shadows.sm]}>
        <Text style={[typography.h3, { color: theme.textPrimary }]}>Overall Attendance</Text>
        <Text style={[typography.h1, { color: summary?.overallPercentage && summary.overallPercentage < 75 ? palette.error[500] : palette.success[500], marginVertical: spacing.sm }]}>
          {summary?.overallPercentage}%
        </Text>
        <Text style={[typography.bodyMedium, { color: theme.textSecondary }]}>
          {summary?.attendedClasses} / {summary?.totalClasses} Classes Attended
        </Text>
        
        <TouchableOpacity 
          style={styles.historyBtn}
          onPress={() => navigation.navigate('AttendanceDetails')}
        >
          <Text style={[typography.bodyMedium, { color: palette.primary[600] }]}>View Detailed Log</Text>
        </TouchableOpacity>
      </View>

      {/* Subject Wise */}
      <Text style={[typography.h3, { color: theme.textPrimary, marginTop: spacing.md, marginBottom: spacing.md }]}>
        Subject Wise
      </Text>

      {summary?.subjects.map(sub => (
        <TouchableOpacity
          key={sub.id}
          style={[styles.subjectCard, { backgroundColor: theme.surface }, shadows.sm]}
          onPress={() => navigation.navigate('SubjectAttendance', { subjectId: sub.id, subjectName: sub.name })}
        >
          <View style={styles.subHeader}>
            <Text style={[typography.bodyMedium, { color: theme.textPrimary }]}>{sub.name}</Text>
            <Text style={[typography.h4, { color: sub.percentage < 75 ? palette.error[500] : palette.success[500] }]}>
              {sub.percentage}%
            </Text>
          </View>
          
          {/* Progress Bar */}
          <View style={[styles.progressBarBg, { backgroundColor: theme.border }]}>
            <View 
              style={[
                styles.progressBarFill, 
                { 
                  width: `${sub.percentage}%`, 
                  backgroundColor: sub.percentage < 75 ? palette.error[500] : palette.success[500] 
                }
              ]} 
            />
          </View>
          
          <Text style={[typography.micro, { color: theme.textSecondary, marginTop: spacing.xs }]}>
            {sub.attended} / {sub.total} classes attended
          </Text>
        </TouchableOpacity>
      ))}

    </ScrollView>
  );
};

const styles = StyleSheet.create({
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  content: { padding: spacing.lg, paddingBottom: spacing['3xl'] },
  alertContainer: { marginBottom: spacing.md },
  alertBox: {
    padding: spacing.md,
    borderRadius: borderRadius.md,
    marginBottom: spacing.sm,
    borderLeftWidth: 4,
    borderLeftColor: palette.error[500],
  },
  card: {
    padding: spacing.xl,
    borderRadius: borderRadius.xl,
    marginBottom: spacing.lg,
  },
  historyBtn: {
    marginTop: spacing.md,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    backgroundColor: palette.primary[100],
    borderRadius: borderRadius.full,
  },
  subjectCard: {
    padding: spacing.md,
    borderRadius: borderRadius.lg,
    marginBottom: spacing.md,
  },
  subHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  progressBarBg: {
    height: 8,
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    borderRadius: 4,
  },
});

export default AttendanceSummaryScreen;
