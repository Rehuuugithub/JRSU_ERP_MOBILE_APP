/**
 * QuickActionGrid — 3×3 module shortcut grid on Dashboard
 */

import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useThemeStore } from '../store';
import { palette } from '../theme/colors';
import { typography } from '../theme/typography';
import { spacing, borderRadius, shadows } from '../theme/spacing';

interface QuickAction {
  id: string;
  label: string;
  icon: string;
  color: string;
  onPress: () => void;
}

interface QuickActionGridProps {
  actions: QuickAction[];
}

const QuickActionGrid: React.FC<QuickActionGridProps> = ({ actions }) => {
  const { theme } = useThemeStore();

  return (
    <View style={styles.grid}>
      {actions.map((action) => (
        <TouchableOpacity
          key={action.id}
          style={[styles.item, { backgroundColor: theme.surface }, shadows.sm]}
          activeOpacity={0.7}
          onPress={action.onPress}
        >
          <View style={[styles.iconCircle, { backgroundColor: action.color + '18' }]}>
            <Text style={{ fontSize: 22 }}>{action.icon}</Text>
          </View>
          <Text
            style={[typography.captionStrong, { color: theme.textPrimary, marginTop: spacing.sm }]}
            numberOfLines={1}
          >
            {action.label}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  item: {
    width: '31%',
    alignItems: 'center',
    paddingVertical: spacing.base,
    paddingHorizontal: spacing.sm,
    borderRadius: borderRadius.xl,
    marginBottom: spacing.md,
  },
  iconCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default QuickActionGrid;
