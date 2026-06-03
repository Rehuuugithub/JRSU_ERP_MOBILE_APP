/**
 * HomeScreen — Dashboard
 *
 * Central hub with student card, attendance widget, quick actions,
 * and upcoming notifications. All data from mockApi.
 */

import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  RefreshControl,
  TouchableOpacity,
} from 'react-native';
import { useAuthStore, useThemeStore } from '../../store';
import {
  StudentCard,
  AttendanceCard,
  QuickActionGrid,
  NotificationCard,
  Loader,
} from '../../components';
import { mockApi } from '../../api/mockApi';
import { UNIVERSITY } from '../../constants/university';
import { typography } from '../../theme/typography';
import { spacing } from '../../theme/spacing';
import { palette } from '../../theme/colors';

const HomeScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const { theme } = useThemeStore();
  const user = useAuthStore((s) => s.user);

  const [attendance, setAttendance] = useState<any>(null);
  const [todayClasses, setTodayClasses] = useState<any>(null);
  const [notifications, setNotifications] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchData = async () => {
    try {
      const [att, tt, notifs] = await Promise.all([
        mockApi.getAttendanceSummary(),
        mockApi.getDailyTimetable(),
        mockApi.getNotifications(),
      ]);
      setAttendance(att);
      setTodayClasses(tt);
      setNotifications(notifs.filter((n: any) => !n.read).slice(0, 3));
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const quickActions = [
    { id: '1', label: 'Attendance', icon: '✅', color: palette.success[500], onPress: () => navigation.navigate('Attendance') },
    { id: '2', label: 'Timetable', icon: '📅', color: palette.info[500], onPress: () => {} },
    { id: '3', label: 'Assignments', icon: '📝', color: palette.primary[500], onPress: () => navigation.navigate('Assignments') },
    { id: '4', label: 'Results', icon: '🎓', color: palette.secondary[500], onPress: () => navigation.navigate('Results') },
    { id: '5', label: 'Fees', icon: '💳', color: palette.warning[500], onPress: () => {} },
    { id: '6', label: 'Exams', icon: '📋', color: palette.error[500], onPress: () => navigation.navigate('Exams') },
    { id: '7', label: 'Placement', icon: '💼', color: palette.success[700], onPress: () => {} },
    { id: '8', label: 'Materials', icon: '📚', color: palette.info[700], onPress: () => navigation.navigate('Materials') },
    { id: '9', label: 'More', icon: '⚙️', color: palette.gray[500], onPress: () => {} },
  ];

  if (loading) return <Loader />;

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.background }]}
      contentContainerStyle={styles.content}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={() => { setRefreshing(true); fetchData(); }} />
      }
    >
      {/* Greeting */}
      <Text style={[typography.h2, { color: theme.textPrimary }]}>
        Welcome to {UNIVERSITY.shortName}, {user?.firstName} 👋
      </Text>
      <Text style={[typography.caption, { color: theme.textSecondary, marginBottom: spacing.lg }]}>
        {new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
      </Text>

      {/* Student Banner */}
      {user && <StudentCard user={user} />}

      {/* Attendance Widget */}
      <View style={styles.section}>
        <Text style={[typography.h3, { color: theme.textPrimary }]}>Attendance</Text>
        {attendance && (
          <TouchableOpacity 
            style={[styles.attendanceBadge, { backgroundColor: theme.surface }]}
            onPress={() => navigation.navigate('Attendance')}
          >
            <Text style={[typography.h1, { color: palette.primary[500] }]}>
              {attendance.summary.overallPercentage}%
            </Text>
            <Text style={[typography.micro, { color: theme.textSecondary }]}>
              {attendance.summary.attendedClasses} / {attendance.summary.totalClasses} classes
            </Text>
          </TouchableOpacity>
        )}
        {attendance?.subjects?.slice(0, 3).map((sub: any) => (
          <AttendanceCard
            key={sub.id}
            subjectName={sub.name}
            percentage={sub.percentage}
            total={sub.total}
            attended={sub.attended}
          />
        ))}
      </View>

      {/* Today's Schedule */}
      {todayClasses?.classes?.length > 0 && (
        <View style={styles.section}>
          <Text style={[typography.h3, { color: theme.textPrimary }]}>Today's Classes</Text>
          {todayClasses.classes.map((cls: any, idx: number) => (
            <View
              key={idx}
              style={[styles.classRow, { backgroundColor: theme.surface, borderLeftColor: palette.primary[500] }]}
            >
              <Text style={[typography.captionStrong, { color: palette.primary[500] }]}>{cls.time}</Text>
              <Text style={[typography.bodyMedium, { color: theme.textPrimary }]}>{cls.subject}</Text>
              <Text style={[typography.micro, { color: theme.textSecondary }]}>
                {cls.faculty} • {cls.room}
              </Text>
            </View>
          ))}
        </View>
      )}

      {/* Quick Actions */}
      <View style={styles.section}>
        <Text style={[typography.h3, { color: theme.textPrimary, marginBottom: spacing.md }]}>
          Quick Actions
        </Text>
        <QuickActionGrid actions={quickActions} />
      </View>

      {/* Recent Notifications */}
      {notifications.length > 0 && (
        <View style={styles.section}>
          <Text style={[typography.h3, { color: theme.textPrimary, marginBottom: spacing.md }]}>
            Latest University Notices
          </Text>
          {notifications.map((n: any) => (
            <NotificationCard key={n.id} {...n} />
          ))}
        </View>
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: spacing.lg, paddingBottom: spacing['3xl'] },
  section: { marginTop: spacing.xl },
  attendanceBadge: {
    alignItems: 'center',
    paddingVertical: spacing.base,
    borderRadius: 12,
    marginVertical: spacing.md,
  },
  classRow: {
    padding: spacing.md,
    borderRadius: 10,
    borderLeftWidth: 4,
    marginTop: spacing.sm,
  },
});

export default HomeScreen;
