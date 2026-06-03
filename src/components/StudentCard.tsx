/**
 * StudentCard — Dashboard banner card showing student info
 */

import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import { palette } from '../theme/colors';
import { typography } from '../theme/typography';
import { spacing, borderRadius, shadows } from '../theme/spacing';
import type { User } from '../store/useAuthStore';
import { resolveProfileImage } from '../utils/imageResolver';

interface StudentCardProps {
  user: User;
}

const StudentCard: React.FC<StudentCardProps> = ({ user }) => {
  return (
    <View style={styles.card}>
      <View style={styles.gradient}>
        <Image
          source={resolveProfileImage(user.profileImageUrl)}
          style={styles.avatar}
        />
        <View style={styles.info}>
          <Text style={[typography.h3, { color: palette.white }]}>
            {user.firstName} {user.lastName}
          </Text>
          <Text style={[typography.caption, { color: palette.primary[100], marginTop: 2 }]}>
            {user.course}
          </Text>
          <Text style={[typography.micro, { color: palette.primary[200], marginTop: 2 }]}>
            Semester {user.semester} • Batch {user.batch}
          </Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: borderRadius.xl,
    overflow: 'hidden',
    ...shadows.md,
  },
  gradient: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.lg,
    backgroundColor: palette.primary[500],
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: borderRadius.full,
    borderWidth: 2,
    borderColor: palette.white,
  },
  info: {
    marginLeft: spacing.base,
    flex: 1,
  },
});

export default StudentCard;
