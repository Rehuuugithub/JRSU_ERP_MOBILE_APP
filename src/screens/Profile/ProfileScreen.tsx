/**
 * ProfileScreen — Student profile view
 */

import React from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { ProfileStackParamList } from '../../navigation/ProfileStack';
import { useAuthStore, useThemeStore } from '../../store';
import { resolveProfileImage } from '../../utils/imageResolver';
import { AppButton } from '../../components';
import { typography } from '../../theme/typography';
import { spacing, borderRadius, shadows } from '../../theme/spacing';
import { palette } from '../../theme/colors';

const ProfileScreen: React.FC = () => {
  const { theme, isDark, toggleTheme } = useThemeStore();
  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);
  const navigation = useNavigation<NativeStackNavigationProp<ProfileStackParamList>>();

  if (!user) return null;

  const rows = [
    { label: 'Student ID', value: user.id },
    { label: 'Email', value: user.email },
    { label: 'Phone', value: user.phone },
    { label: 'Course', value: user.course },
    { label: 'Semester', value: `${user.semester}` },
    { label: 'Batch', value: user.batch },
    { label: 'Blood Group', value: user.bloodGroup },
    { label: 'Date of Birth', value: new Date(user.dob).toLocaleDateString('en-IN') },
  ];

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.background }]}
      contentContainerStyle={styles.content}
    >
      {/* Avatar */}
      <View style={styles.avatarSection}>
        <Image source={resolveProfileImage(user.profileImageUrl)} style={styles.avatar} />
        <Text style={[typography.h2, { color: theme.textPrimary, marginTop: spacing.md }]}>
          {user.firstName} {user.lastName}
        </Text>
        <Text style={[typography.caption, { color: theme.textSecondary }]}>{user.course}</Text>
      </View>

      {/* Info Card */}
      <View style={[styles.card, { backgroundColor: theme.surface }, shadows.sm]}>
        <Text style={[typography.h3, { color: theme.textPrimary, marginBottom: spacing.md }]}>
          Personal Information
        </Text>
        {rows.map((row, idx) => (
          <View
            key={row.label}
            style={[
              styles.row,
              idx < rows.length - 1 && { borderBottomWidth: 1, borderBottomColor: theme.border },
            ]}
          >
            <Text style={[typography.caption, { color: theme.textSecondary }]}>{row.label}</Text>
            <Text style={[typography.bodyMedium, { color: theme.textPrimary }]}>{row.value}</Text>
          </View>
        ))}
      </View>

      {/* Navigation Links */}
      <View style={[styles.card, { backgroundColor: theme.surface }, shadows.sm]}>
        <TouchableOpacity 
          style={[styles.settingRow, { borderBottomWidth: 1, borderBottomColor: theme.border }]} 
          onPress={() => navigation.navigate('AcademicInfo')}
        >
          <Text style={[typography.bodyMedium, { color: theme.textPrimary }]}>
            🎓  Academic Information
          </Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={styles.settingRow} 
          onPress={() => navigation.navigate('DigitalIDCard')}
        >
          <Text style={[typography.bodyMedium, { color: theme.textPrimary }]}>
            🪪  Digital ID Card
          </Text>
        </TouchableOpacity>
      </View>

      {/* Settings */}
      <View style={[styles.card, { backgroundColor: theme.surface }, shadows.sm]}>
        <TouchableOpacity style={styles.settingRow} onPress={toggleTheme}>
          <Text style={[typography.bodyMedium, { color: theme.textPrimary }]}>
            {isDark ? '☀️  Switch to Light Mode' : '🌙  Switch to Dark Mode'}
          </Text>
        </TouchableOpacity>
      </View>

      {/* Logout */}
      <AppButton
        title="Sign Out"
        variant="outline"
        onPress={logout}
        style={{ marginTop: spacing.lg }}
      />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: spacing.lg, paddingBottom: spacing['3xl'] },
  avatarSection: { alignItems: 'center', marginBottom: spacing.xl },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 3,
    borderColor: palette.primary[500],
  },
  card: {
    borderRadius: borderRadius.xl,
    padding: spacing.lg,
    marginBottom: spacing.base,
  },
  row: {
    paddingVertical: spacing.md,
  },
  settingRow: {
    paddingVertical: spacing.md,
  },
});

export default ProfileScreen;
