import React, { useState, useCallback } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useRoute, useFocusEffect } from '@react-navigation/native';
import { RouteProp } from '@react-navigation/native';
import { ExamsStackParamList } from '../../navigation/ExamsStack';
import { examsApi } from '../../api/examsApi';
import { Exam } from '../../types/exams';
import { useThemeStore } from '../../store';
import { typography } from '../../theme/typography';
import { spacing, borderRadius, shadows } from '../../theme/spacing';
import { palette } from '../../theme/colors';
import { Loader } from '../../components';

const ExamDetailScreen: React.FC = () => {
  const { theme } = useThemeStore();
  const route = useRoute<RouteProp<ExamsStackParamList, 'ExamDetail'>>();
  const { examId } = route.params;

  const [exam, setExam] = useState<Exam | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchDetail = async () => {
    try {
      const result = await examsApi.getExamById(examId);
      setExam(result || null);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      fetchDetail();
    }, [examId])
  );

  if (loading) return <Loader />;
  if (!exam) return (
    <View style={[styles.center, { backgroundColor: theme.background }]}>
      <Text style={[typography.body, { color: palette.error[500] }]}>Exam not found.</Text>
    </View>
  );

  return (
    <View style={{ flex: 1, backgroundColor: theme.background }}>
      <ScrollView contentContainerStyle={styles.content}>
        
        <View style={[styles.headerCard, { backgroundColor: theme.surface }, shadows.sm]}>
          <Text style={[typography.h2, { color: theme.textPrimary, marginBottom: spacing.xs }]}>
            {exam.subject}
          </Text>
          <Text style={[typography.bodyMedium, { color: theme.textSecondary, marginBottom: spacing.lg }]}>
            {exam.title}
          </Text>
          
          <View style={[styles.statusBadge, { backgroundColor: exam.status === 'upcoming' ? palette.warning[100] : palette.success[100] }]}>
            <Text style={[typography.bodyStrong, { color: exam.status === 'upcoming' ? palette.warning[700] : palette.success[700], textTransform: 'uppercase' }]}>
              {exam.status}
            </Text>
          </View>
        </View>

        <View style={styles.metaContainer}>
          <View style={[styles.metaItem, { backgroundColor: theme.surface }, shadows.sm]}>
            <Text style={{ fontSize: 24, marginBottom: spacing.xs }}>📅</Text>
            <Text style={[typography.micro, { color: theme.textDisabled }]}>Date</Text>
            <Text style={[typography.bodyStrong, { color: theme.textPrimary, marginTop: 2 }]}>
              {new Date(exam.date).toLocaleDateString()}
            </Text>
          </View>
          
          <View style={[styles.metaItem, { backgroundColor: theme.surface }, shadows.sm]}>
            <Text style={{ fontSize: 24, marginBottom: spacing.xs }}>⏰</Text>
            <Text style={[typography.micro, { color: theme.textDisabled }]}>Time</Text>
            <Text style={[typography.bodyStrong, { color: theme.textPrimary, marginTop: 2 }]}>
              {exam.time}
            </Text>
          </View>
        </View>

        <View style={styles.metaContainer}>
          <View style={[styles.metaItem, { backgroundColor: theme.surface }, shadows.sm]}>
            <Text style={{ fontSize: 24, marginBottom: spacing.xs }}>⏳</Text>
            <Text style={[typography.micro, { color: theme.textDisabled }]}>Duration</Text>
            <Text style={[typography.bodyStrong, { color: theme.textPrimary, marginTop: 2 }]}>
              {exam.duration}
            </Text>
          </View>
          
          <View style={[styles.metaItem, { backgroundColor: theme.surface }, shadows.sm]}>
            <Text style={{ fontSize: 24, marginBottom: spacing.xs }}>📍</Text>
            <Text style={[typography.micro, { color: theme.textDisabled }]}>Room</Text>
            <Text style={[typography.bodyStrong, { color: theme.textPrimary, marginTop: 2 }]}>
              {exam.room}
            </Text>
          </View>
        </View>

        <Text style={[typography.h3, { color: theme.textPrimary, marginTop: spacing.xl, marginBottom: spacing.md }]}>
          Syllabus & Topics
        </Text>
        <View style={[styles.syllabusCard, { backgroundColor: theme.surface }, shadows.sm]}>
          {exam.syllabus.map((topic, index) => (
            <View key={index} style={styles.topicRow}>
              <View style={[styles.bullet, { backgroundColor: palette.primary[500] }]} />
              <Text style={[typography.body, { color: theme.textSecondary, flex: 1 }]}>
                {topic}
              </Text>
            </View>
          ))}
        </View>

      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  content: {
    padding: spacing.lg,
    paddingBottom: spacing['4xl'],
  },
  headerCard: {
    padding: spacing.xl,
    borderRadius: borderRadius.lg,
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
    alignSelf: 'flex-start',
  },
  metaContainer: {
    flexDirection: 'row',
    marginTop: spacing.md,
    gap: spacing.md,
  },
  metaItem: {
    flex: 1,
    padding: spacing.md,
    borderRadius: borderRadius.md,
    alignItems: 'center',
  },
  syllabusCard: {
    padding: spacing.lg,
    borderRadius: borderRadius.lg,
  },
  topicRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: spacing.md,
  },
  bullet: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginTop: 8,
    marginRight: spacing.md,
  }
});

export default ExamDetailScreen;
