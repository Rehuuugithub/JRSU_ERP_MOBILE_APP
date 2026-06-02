/**
 * NotificationCard — Individual notification list item
 */

import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useThemeStore } from '../store';
import { palette } from '../theme/colors';
import { typography } from '../theme/typography';
import { spacing, borderRadius } from '../theme/spacing';

interface NotificationCardProps {
  title: string;
  body: string;
  date: string;
  read: boolean;
  type: 'exam' | 'fee' | 'assignment' | 'placement' | 'alert';
  onPress?: () => void;
}

const typeColor: Record<string, string> = {
  exam: palette.info[500],
  fee: palette.warning[500],
  assignment: palette.primary[500],
  placement: palette.success[500],
  alert: palette.error[500],
};

const NotificationCard: React.FC<NotificationCardProps> = ({
  title,
  body,
  date,
  read,
  type,
  onPress,
}) => {
  const { theme } = useThemeStore();
  const formattedDate = new Date(date).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
  });

  return (
    <TouchableOpacity
      style={[
        styles.card,
        {
          backgroundColor: read ? theme.surface : theme.primaryLight,
          borderLeftColor: typeColor[type] || palette.gray[400],
        },
      ]}
      activeOpacity={0.7}
      onPress={onPress}
    >
      <View style={styles.content}>
        <Text
          style={[
            read ? typography.body : typography.bodyMedium,
            { color: theme.textPrimary },
          ]}
          numberOfLines={1}
        >
          {title}
        </Text>
        <Text
          style={[typography.caption, { color: theme.textSecondary, marginTop: 2 }]}
          numberOfLines={2}
        >
          {body}
        </Text>
      </View>
      <Text style={[typography.micro, { color: theme.textDisabled }]}>{formattedDate}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.base,
    borderRadius: borderRadius.lg,
    borderLeftWidth: 4,
    marginBottom: spacing.sm,
  },
  content: {
    flex: 1,
    marginRight: spacing.sm,
  },
});

export default NotificationCard;
