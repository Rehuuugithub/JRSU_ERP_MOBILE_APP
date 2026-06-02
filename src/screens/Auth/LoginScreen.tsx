/**
 * LoginScreen — Authentication entry point
 *
 * Uses react-hook-form for validation and mockApi for auth.
 * Mock credentials: STU10293 / password123
 */

import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import { useAuthStore, useThemeStore } from '../../store';
import { AppButton, AppInput } from '../../components';
import { typography } from '../../theme/typography';
import { spacing } from '../../theme/spacing';
import { palette } from '../../theme/colors';
import { mockApi } from '../../api/mockApi';
import { UNIVERSITY } from '../../constants/university';

interface LoginFormData {
  studentId: string;
  password: string;
}

const LoginScreen: React.FC = () => {
  const { theme } = useThemeStore();
  const login = useAuthStore((s) => s.login);
  const [loading, setLoading] = useState(false);

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    defaultValues: { studentId: '', password: '' },
  });

  const onSubmit = async (data: LoginFormData) => {
    setLoading(true);
    try {
      const res = await mockApi.login(data.studentId, data.password);
      await login(res.data.token, res.data.student);
    } catch (err: any) {
      Alert.alert('Login Failed', err.message || 'Invalid credentials. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={[styles.container, { backgroundColor: theme.background }]}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.logoCircle}>
            <Text style={styles.logoText}>🛡️</Text>
          </View>
          <Text style={[typography.h1, { color: theme.textPrimary, marginTop: spacing.xl, textAlign: 'center' }]}>
            {UNIVERSITY.shortName}
          </Text>
          <Text style={[typography.bodyMedium, { color: palette.primary[600], marginTop: spacing.xs, textAlign: 'center' }]}>
            Student Portal
          </Text>
          <Text style={[typography.body, { color: theme.textSecondary, marginTop: spacing.sm, textAlign: 'center' }]}>
            {UNIVERSITY.motto}
          </Text>
        </View>

        {/* Form */}
        <View style={styles.form}>
          <Controller
            control={control}
            name="studentId"
            rules={{ required: 'Student ID is required' }}
            render={({ field: { onChange, value } }) => (
              <AppInput
                label="Enrollment Number"
                placeholder="e.g. JRSU2023001"
                value={value}
                onChangeText={onChange}
                autoCapitalize="characters"
                error={errors.studentId?.message}
              />
            )}
          />

          <Controller
            control={control}
            name="password"
            rules={{
              required: 'Password is required',
              minLength: { value: 6, message: 'Password must be at least 6 characters' },
            }}
            render={({ field: { onChange, value } }) => (
              <AppInput
                label="Password"
                placeholder="Enter your password"
                value={value}
                onChangeText={onChange}
                isPassword
                error={errors.password?.message}
              />
            )}
          />

          <TouchableOpacity style={styles.forgotLink}>
            <Text style={[typography.captionStrong, { color: palette.primary[500] }]}>
              Forgot Password?
            </Text>
          </TouchableOpacity>

          <AppButton
            title="Sign In"
            onPress={handleSubmit(onSubmit)}
            loading={loading}
            style={{ marginTop: spacing.lg }}
          />
        </View>

        {/* Footer links */}
        <View style={styles.footerLinks}>
          <TouchableOpacity>
            <Text style={[typography.micro, { color: palette.primary[500] }]}>Help Desk</Text>
          </TouchableOpacity>
          <Text style={[typography.micro, { color: theme.textDisabled }]}> | </Text>
          <TouchableOpacity>
            <Text style={[typography.micro, { color: palette.primary[500] }]}>Official Website</Text>
          </TouchableOpacity>
        </View>

        <Text
          style={[
            typography.micro,
            { color: theme.textDisabled, textAlign: 'center', marginTop: spacing.xl },
          ]}
        >
          Demo: STU10293 / password123
        </Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: spacing.xl,
    paddingBottom: spacing['3xl'],
  },
  header: {
    alignItems: 'center',
    marginBottom: spacing['2xl'],
  },
  logoCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: palette.primary[100],
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoText: {
    fontSize: 36,
  },
  form: {
    width: '100%',
  },
  forgotLink: {
    alignSelf: 'flex-end',
    marginTop: -spacing.sm,
    marginBottom: spacing.sm,
  },
  footerLinks: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: spacing['2xl'],
  },
});

export default LoginScreen;
