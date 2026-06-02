import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, ActivityIndicator } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { TimetableStackParamList } from '../../navigation/TimetableStack';
import { timetableApi } from '../../api/timetableApi';
import { DayTimetable } from '../../types/timetable';
import { useThemeStore } from '../../store';
import { typography } from '../../theme/typography';
import { spacing, borderRadius, shadows } from '../../theme/spacing';
import { palette } from '../../theme/colors';

const DailyTimetableScreen: React.FC = () => {
  const { theme } = useThemeStore();
  const navigation = useNavigation<NativeStackNavigationProp<TimetableStackParamList>>();
  
  const [data, setData] = useState<DayTimetable | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const result = await timetableApi.getDailyTimetable();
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
        <TouchableOpacity style={[styles.toggleBtn, styles.toggleActive, { backgroundColor: palette.primary[500] }]}>
          <Text style={[typography.bodyMedium, { color: '#fff' }]}>Daily</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={styles.toggleBtn}
          onPress={() => navigation.navigate('WeeklyTimetable')}
        >
          <Text style={[typography.bodyMedium, { color: theme.textSecondary }]}>Weekly</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={[typography.h3, { color: theme.textPrimary, marginBottom: spacing.md }]}>
          {data?.day}
        </Text>

        {data?.classes.map((cls, idx) => (
          <TouchableOpacity 
            key={idx} 
            style={[styles.classCard, { backgroundColor: theme.surface }, shadows.sm]}
            onPress={() => navigation.navigate('ClassDetail', { classId: (cls as any).id, subject: cls.subject })}
          >
            <View style={styles.timeCol}>
              <Text style={[typography.captionStrong, { color: palette.primary[600] }]}>
                {cls.time.split(' - ')[0]}
              </Text>
              <View style={styles.timeLine} />
              <Text style={[typography.caption, { color: theme.textSecondary }]}>
                {cls.time.split(' - ')[1]}
              </Text>
            </View>
            
            <View style={[styles.detailCol, { borderLeftColor: theme.border }]}>
              <Text style={[typography.h4, { color: theme.textPrimary }]}>{cls.subject}</Text>
              <Text style={[typography.bodyMedium, { color: theme.textSecondary, marginTop: 4 }]}>
                {cls.faculty}
              </Text>
              <View style={styles.roomBadge}>
                <Text style={[typography.micro, { color: palette.primary[700] }]}>📍 {cls.room}</Text>
              </View>
            </View>
          </TouchableOpacity>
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
  classCard: {
    flexDirection: 'row',
    borderRadius: borderRadius.lg,
    marginBottom: spacing.md,
    padding: spacing.md,
  },
  timeCol: {
    width: 80,
    alignItems: 'center',
    justifyContent: 'center',
  },
  timeLine: {
    width: 2,
    height: 20,
    backgroundColor: palette.primary[200],
    marginVertical: 4,
  },
  detailCol: {
    flex: 1,
    borderLeftWidth: 1,
    paddingLeft: spacing.md,
    justifyContent: 'center',
  },
  roomBadge: {
    backgroundColor: palette.primary[100],
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: borderRadius.sm,
    marginTop: spacing.sm,
  },
});

export default DailyTimetableScreen;
