import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, ActivityIndicator } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { TimetableStackParamList } from '../../navigation/TimetableStack';
import { timetableApi } from '../../api/timetableApi';
import { WeeklyTimetable } from '../../types/timetable';
import { useThemeStore } from '../../store';
import { typography } from '../../theme/typography';
import { spacing, borderRadius, shadows } from '../../theme/spacing';
import { palette } from '../../theme/colors';

const WeeklyTimetableScreen: React.FC = () => {
  const { theme } = useThemeStore();
  const navigation = useNavigation<NativeStackNavigationProp<TimetableStackParamList>>();
  
  const [data, setData] = useState<WeeklyTimetable | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const result = await timetableApi.getWeeklyTimetable();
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

  return (
    <View style={{ flex: 1, backgroundColor: theme.background }}>
      {/* Toggle View */}
      <View style={[styles.toggleContainer, { backgroundColor: theme.surface }]}>
        <TouchableOpacity 
          style={styles.toggleBtn}
          onPress={() => navigation.navigate('DailyTimetable')}
        >
          <Text style={[typography.bodyMedium, { color: theme.textSecondary }]}>Daily</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.toggleBtn, styles.toggleActive, { backgroundColor: palette.primary[500] }]}>
          <Text style={[typography.bodyMedium, { color: '#fff' }]}>Weekly</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {data?.week.map((dayData, idx) => (
          <View key={idx} style={styles.daySection}>
            <Text style={[typography.h3, { color: theme.textPrimary, marginBottom: spacing.sm }]}>
              {dayData.day}
            </Text>
            
            {dayData.classes.map((cls, cIdx) => (
              <TouchableOpacity 
                key={cIdx} 
                style={[styles.classCard, { backgroundColor: theme.surface }, shadows.sm]}
                onPress={() => navigation.navigate('ClassDetail', { classId: (cls as any).id, subject: cls.subject })}
              >
                <View style={styles.timeCol}>
                  <Text style={[typography.captionStrong, { color: theme.textPrimary }]}>
                    {cls.time.split(' - ')[0]}
                  </Text>
                </View>
                <View style={[styles.detailCol, { borderLeftColor: palette.primary[500] }]}>
                  <Text style={[typography.bodyMedium, { color: theme.textPrimary }]}>{cls.subject}</Text>
                  <Text style={[typography.micro, { color: theme.textSecondary }]}>{cls.room}</Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  toggleContainer: {
    flexDirection: 'row',
    margin: spacing.lg,
    borderRadius: borderRadius.md,
    padding: 4,
  },
  toggleBtn: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.sm,
  },
  toggleActive: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 1,
    elevation: 2,
  },
  content: { paddingHorizontal: spacing.lg, paddingBottom: spacing['3xl'] },
  daySection: {
    marginBottom: spacing.xl,
  },
  classCard: {
    flexDirection: 'row',
    borderRadius: borderRadius.md,
    marginBottom: spacing.sm,
    padding: spacing.sm,
    alignItems: 'center',
  },
  timeCol: {
    width: 70,
    alignItems: 'center',
  },
  detailCol: {
    flex: 1,
    borderLeftWidth: 3,
    paddingLeft: spacing.sm,
  },
});

export default WeeklyTimetableScreen;
