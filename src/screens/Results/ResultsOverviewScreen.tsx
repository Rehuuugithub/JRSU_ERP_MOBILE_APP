import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { ResultsStackParamList } from '../../navigation/ResultsStack';
import { resultsApi } from '../../api/resultsApi';
import { ResultData } from '../../types/results';
import { useThemeStore } from '../../store';
import { typography } from '../../theme/typography';
import { spacing, borderRadius, shadows } from '../../theme/spacing';
import { palette } from '../../theme/colors';
import { Loader } from '../../components';

const ResultsOverviewScreen: React.FC = () => {
  const { theme } = useThemeStore();
  const navigation = useNavigation<NativeStackNavigationProp<ResultsStackParamList>>();

  const [data, setData] = useState<ResultData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const results = await resultsApi.getResults();
        setData(results);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const getGradeColor = (sgpa: number) => {
    if (sgpa >= 9.0) return palette.success[500];
    if (sgpa >= 8.0) return palette.info[500];
    if (sgpa >= 7.0) return palette.warning[500];
    return palette.error[500];
  };

  if (loading) return <Loader />;
  if (!data) return (
    <View style={[styles.center, { backgroundColor: theme.background }]}>
      <Text style={[typography.body, { color: palette.error[500] }]}>Could not load results.</Text>
    </View>
  );

  return (
    <ScrollView style={{ flex: 1, backgroundColor: theme.background }} contentContainerStyle={styles.content}>

      {/* CGPA Hero Card */}
      <View style={[styles.heroCard, shadows.md]}>
        <View style={styles.heroGradient}>
          <Text style={[typography.caption, { color: palette.primary[300] }]}>Cumulative GPA</Text>
          <Text style={styles.cgpaText}>{data.cgpa.toFixed(2)}</Text>
          <Text style={[typography.micro, { color: palette.primary[400] }]}>out of 10.00</Text>
        </View>

        {/* Progress bar */}
        <View style={styles.progressBarContainer}>
          <View style={[styles.progressBar, { width: `${(data.cgpa / 10) * 100}%` }]} />
        </View>
      </View>

      {/* Semester List */}
      <Text style={[typography.h3, { color: theme.textPrimary, marginTop: spacing.xl, marginBottom: spacing.md }]}>
        Semester-wise Results
      </Text>

      {data.semesters.map((sem) => (
        <TouchableOpacity
          key={sem.semester}
          style={[styles.semCard, { backgroundColor: theme.surface }, shadows.sm]}
          onPress={() => navigation.navigate('SemesterDetail', { semester: sem.semester })}
        >
          <View style={styles.semCardLeft}>
            <View style={[styles.semBadge, { backgroundColor: palette.primary[700] }]}>
              <Text style={[typography.bodyStrong, { color: palette.white }]}>S{sem.semester}</Text>
            </View>
            <View style={{ marginLeft: spacing.md }}>
              <Text style={[typography.bodyStrong, { color: theme.textPrimary }]}>Semester {sem.semester}</Text>
              <Text style={[typography.caption, { color: theme.textSecondary }]}>
                {sem.subjects.length} subjects
              </Text>
            </View>
          </View>

          <View style={styles.semCardRight}>
            <Text style={[typography.h3, { color: getGradeColor(sem.sgpa) }]}>
              {sem.sgpa.toFixed(1)}
            </Text>
            <Text style={[typography.micro, { color: theme.textDisabled }]}>SGPA</Text>
          </View>
        </TouchableOpacity>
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
  heroCard: {
    borderRadius: borderRadius.xl,
    overflow: 'hidden',
  },
  heroGradient: {
    backgroundColor: palette.primary[700],
    padding: spacing.xl,
    alignItems: 'center',
  },
  cgpaText: {
    fontSize: 56,
    fontWeight: '800',
    color: palette.secondary[500],
    letterSpacing: -1,
    marginVertical: spacing.xs,
  },
  progressBarContainer: {
    height: 6,
    backgroundColor: palette.primary[500],
  },
  progressBar: {
    height: 6,
    backgroundColor: palette.secondary[500],
  },
  semCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: spacing.lg,
    borderRadius: borderRadius.lg,
    marginBottom: spacing.md,
  },
  semCardLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  semBadge: {
    width: 44,
    height: 44,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  semCardRight: {
    alignItems: 'flex-end',
  },
});

export default ResultsOverviewScreen;
