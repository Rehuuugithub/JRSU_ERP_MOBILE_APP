import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useRoute } from '@react-navigation/native';
import { RouteProp } from '@react-navigation/native';
import { ResultsStackParamList } from '../../navigation/ResultsStack';
import { resultsApi } from '../../api/resultsApi';
import { SemesterResult } from '../../types/results';
import { useThemeStore } from '../../store';
import { typography } from '../../theme/typography';
import { spacing, borderRadius, shadows } from '../../theme/spacing';
import { palette } from '../../theme/colors';
import { Loader } from '../../components';

const gradePoints: Record<string, number> = {
  'A+': 10, 'A': 9, 'B+': 8, 'B': 7, 'C+': 6, 'C': 5, 'D': 4, 'F': 0,
};

const getGradeBgColor = (grade: string) => {
  const gp = gradePoints[grade] ?? 0;
  if (gp >= 9) return palette.success[100];
  if (gp >= 7) return palette.info[100];
  if (gp >= 5) return palette.warning[100];
  return palette.error[100];
};

const getGradeTextColor = (grade: string) => {
  const gp = gradePoints[grade] ?? 0;
  if (gp >= 9) return palette.success[700];
  if (gp >= 7) return palette.info[700];
  if (gp >= 5) return palette.warning[700];
  return palette.error[700];
};

const SemesterDetailScreen: React.FC = () => {
  const { theme } = useThemeStore();
  const route = useRoute<RouteProp<ResultsStackParamList, 'SemesterDetail'>>();
  const { semester } = route.params;

  const [data, setData] = useState<SemesterResult | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const result = await resultsApi.getSemesterResult(semester);
        setData(result || null);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    })();
  }, [semester]);

  if (loading) return <Loader />;
  if (!data) return (
    <View style={[styles.center, { backgroundColor: theme.background }]}>
      <Text style={[typography.body, { color: palette.error[500] }]}>Results not available.</Text>
    </View>
  );

  const totalCredits = data.subjects.reduce((sum, s) => sum + s.credits, 0);

  return (
    <ScrollView style={{ flex: 1, backgroundColor: theme.background }} contentContainerStyle={styles.content}>

      {/* Header Card */}
      <View style={[styles.headerCard, { backgroundColor: palette.primary[700] }, shadows.md]}>
        <Text style={[typography.bodyStrong, { color: palette.primary[300] }]}>
          Semester {data.semester}
        </Text>
        <View style={styles.headerStats}>
          <View style={styles.stat}>
            <Text style={styles.statValue}>{data.sgpa.toFixed(2)}</Text>
            <Text style={[typography.micro, { color: palette.primary[400] }]}>SGPA</Text>
          </View>
          <View style={[styles.statDivider, { backgroundColor: palette.primary[500] }]} />
          <View style={styles.stat}>
            <Text style={styles.statValue}>{totalCredits}</Text>
            <Text style={[typography.micro, { color: palette.primary[400] }]}>Credits</Text>
          </View>
          <View style={[styles.statDivider, { backgroundColor: palette.primary[500] }]} />
          <View style={styles.stat}>
            <Text style={styles.statValue}>{data.subjects.length}</Text>
            <Text style={[typography.micro, { color: palette.primary[400] }]}>Subjects</Text>
          </View>
        </View>
      </View>

      {/* Subject Table */}
      <Text style={[typography.h3, { color: theme.textPrimary, marginTop: spacing.xl, marginBottom: spacing.md }]}>
        Subject Grades
      </Text>

      {/* Table Header */}
      <View style={[styles.tableHeader, { backgroundColor: theme.surface, borderBottomColor: theme.border }]}>
        <Text style={[typography.micro, styles.colCode, { color: theme.textDisabled }]}>CODE</Text>
        <Text style={[typography.micro, styles.colName, { color: theme.textDisabled }]}>SUBJECT</Text>
        <Text style={[typography.micro, styles.colCredits, { color: theme.textDisabled }]}>CR</Text>
        <Text style={[typography.micro, styles.colGrade, { color: theme.textDisabled }]}>GRADE</Text>
      </View>

      {/* Table Rows */}
      {data.subjects.map((subject, index) => (
        <View
          key={subject.code}
          style={[
            styles.tableRow,
            { backgroundColor: theme.surface, borderBottomColor: theme.border },
            index === data.subjects.length - 1 && styles.lastRow,
          ]}
        >
          <Text style={[typography.caption, styles.colCode, { color: theme.textSecondary }]}>
            {subject.code}
          </Text>
          <Text style={[typography.caption, styles.colName, { color: theme.textPrimary }]} numberOfLines={1}>
            {subject.name}
          </Text>
          <Text style={[typography.caption, styles.colCredits, { color: theme.textSecondary }]}>
            {subject.credits}
          </Text>
          <View style={[styles.gradeBadge, { backgroundColor: getGradeBgColor(subject.grade) }]}>
            <Text style={[typography.captionStrong, { color: getGradeTextColor(subject.grade) }]}>
              {subject.grade}
            </Text>
          </View>
        </View>
      ))}

    </ScrollView>
  );
};

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  content: {
    padding: spacing.lg,
    paddingBottom: spacing['4xl'],
  },
  headerCard: {
    borderRadius: borderRadius.xl,
    padding: spacing.xl,
  },
  headerStats: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: spacing.lg,
  },
  stat: {
    alignItems: 'center',
    paddingHorizontal: spacing.xl,
  },
  statValue: {
    fontSize: 28,
    fontWeight: '800',
    color: palette.secondary[500],
  },
  statDivider: {
    width: 1,
    height: 36,
  },
  tableHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderBottomWidth: 1,
    borderTopLeftRadius: borderRadius.lg,
    borderTopRightRadius: borderRadius.lg,
  },
  tableRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.md,
    borderBottomWidth: 1,
  },
  lastRow: {
    borderBottomWidth: 0,
    borderBottomLeftRadius: borderRadius.lg,
    borderBottomRightRadius: borderRadius.lg,
  },
  colCode: { width: 60 },
  colName: { flex: 1, marginRight: spacing.sm },
  colCredits: { width: 30, textAlign: 'center' },
  colGrade: { width: 50, textAlign: 'center' },
  gradeBadge: {
    width: 50,
    paddingVertical: 4,
    borderRadius: 8,
    alignItems: 'center',
  },
});

export default SemesterDetailScreen;
