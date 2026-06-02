/**
 * AttendanceCard — Subject-wise attendance row
 */

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useThemeStore } from '../store';
import { palette } from '../theme/colors';
import { typography } from '../theme/typography';
import { spacing, borderRadius, shadows } from '../theme/spacing';

interface AttendanceCardProps {
  subjectName: string;
  percentage: number;
  total: number;
  attended: number;
}

const AttendanceCard: React.FC<AttendanceCardProps> = ({
  subjectName,
  percentage,
  total,
  attended,
}) => {
  const { theme } = useThemeStore();
  const isLow = percentage < 75;
  const barColor = isLow ? palette.error[500] : palette.success[500];

  return (
    <View style={[styles.card, { backgroundColor: theme.surface }, shadows.sm]}>
      <View style={styles.header}>
        <Text style={[typography.bodyMedium, { color: theme.textPrimary, flex: 1 }]}>
          {subjectName}
        </Text>
        <Text
          style={[
            typography.captionStrong,
            { color: isLow ? palette.error[500] : palette.success[500] },
          ]}
        >
          {percentage.toFixed(1)}%
        </Text>
      </View>
      {/* Progress bar */}
      <View style={[styles.trackBar, { backgroundColor: theme.border }]}>
        <View
          style={[
            styles.fillBar,
            { width: `${Math.min(percentage, 100)}%`, backgroundColor: barColor },
          ]}
        />
      </View>
      <Text style={[typography.micro, { color: theme.textSecondary, marginTop: spacing.xs }]}>
        {attended} / {total} classes attended
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    padding: spacing.base,
    borderRadius: borderRadius.lg,
    marginBottom: spacing.md,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  trackBar: {
    height: 6,
    borderRadius: 3,
    overflow: 'hidden',
  },
  fillBar: {
    height: '100%',
    borderRadius: 3,
  },
});

export default AttendanceCard;
