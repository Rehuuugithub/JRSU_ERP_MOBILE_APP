import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, ActivityIndicator } from 'react-native';
import { useThemeStore } from '../../store';
import { profileApi } from '../../api/profileApi';
import { AcademicInfo } from '../../types/profile';
import { typography } from '../../theme/typography';
import { spacing, borderRadius, shadows } from '../../theme/spacing';
import { palette } from '../../theme/colors';

const AcademicInfoScreen: React.FC = () => {
  const { theme } = useThemeStore();
  const [data, setData] = useState<AcademicInfo | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const result = await profileApi.getAcademicInfo();
        setData(result);
      } catch (err) {
        setError('Failed to load academic information.');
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

  if (error || !data) {
    return (
      <View style={[styles.center, { backgroundColor: theme.background }]}>
        <Text style={[typography.bodyMedium, { color: palette.error[500] }]}>{error}</Text>
      </View>
    );
  }

  return (
    <ScrollView style={{ backgroundColor: theme.background }} contentContainerStyle={styles.content}>
      <View style={[styles.card, { backgroundColor: theme.surface }, shadows.sm]}>
        <Text style={[typography.h3, { color: theme.textPrimary, marginBottom: spacing.md }]}>Current Standing</Text>
        <View style={[styles.row, { borderBottomColor: theme.border }]}>
          <Text style={[typography.caption, { color: theme.textSecondary }]}>Semester</Text>
          <Text style={[typography.bodyMedium, { color: theme.textPrimary }]}>{data.currentSemester}</Text>
        </View>
        <View style={[styles.row, { borderBottomWidth: 0 }]}>
          <Text style={[typography.caption, { color: theme.textSecondary }]}>CGPA</Text>
          <Text style={[typography.bodyMedium, { color: theme.textPrimary }]}>{data.currentCGPA}</Text>
        </View>
      </View>

      <Text style={[typography.h3, { color: theme.textPrimary, marginVertical: spacing.md }]}>Academic History</Text>
      
      {data.history.map((item) => (
        <View key={item.id} style={[styles.card, { backgroundColor: theme.surface }, shadows.sm]}>
          <Text style={[typography.h4, { color: theme.textPrimary, marginBottom: spacing.xs }]}>{item.degree}</Text>
          <Text style={[typography.bodyMedium, { color: theme.textSecondary, marginBottom: spacing.sm }]}>{item.institution}</Text>
          
          <View style={[styles.row, { borderBottomColor: theme.border }]}>
            <Text style={[typography.caption, { color: theme.textSecondary }]}>Passing Year</Text>
            <Text style={[typography.bodyMedium, { color: theme.textPrimary }]}>{item.yearOfCompletion}</Text>
          </View>
          <View style={[styles.row, { borderBottomWidth: 0 }]}>
            <Text style={[typography.caption, { color: theme.textSecondary }]}>Score</Text>
            <Text style={[typography.bodyMedium, { color: theme.textPrimary }]}>{item.score}</Text>
          </View>
        </View>
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    padding: spacing.lg,
    paddingBottom: spacing['3xl'],
  },
  card: {
    borderRadius: borderRadius.xl,
    padding: spacing.lg,
    marginBottom: spacing.md,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
  },
});

export default AcademicInfoScreen;
