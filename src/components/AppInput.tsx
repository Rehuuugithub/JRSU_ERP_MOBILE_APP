/**
 * AppInput — Text input with label, error, and password toggle
 */

import React, { useState } from 'react';
import {
  View,
  TextInput,
  Text,
  TouchableOpacity,
  StyleSheet,
  TextInputProps,
} from 'react-native';
import { useThemeStore } from '../store';
import { typography } from '../theme/typography';
import { spacing, borderRadius } from '../theme/spacing';
import { palette } from '../theme/colors';

interface AppInputProps extends TextInputProps {
  label: string;
  error?: string;
  isPassword?: boolean;
}

const AppInput: React.FC<AppInputProps> = ({
  label,
  error,
  isPassword = false,
  style,
  ...rest
}) => {
  const { theme } = useThemeStore();
  const [secureEntry, setSecureEntry] = useState(isPassword);
  const [isFocused, setIsFocused] = useState(false);

  const borderColor = error
    ? palette.error[500]
    : isFocused
    ? palette.primary[500]
    : theme.border;

  return (
    <View style={styles.container}>
      <Text style={[typography.label, { color: theme.textSecondary, marginBottom: spacing.xs }]}>
        {label}
      </Text>
      <View
        style={[
          styles.inputContainer,
          {
            borderColor,
            backgroundColor: theme.surface,
          },
        ]}
      >
        <TextInput
          style={[
            styles.input,
            typography.body,
            { color: theme.textPrimary },
            style,
          ]}
          placeholderTextColor={theme.textDisabled}
          secureTextEntry={secureEntry}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          {...rest}
        />
        {isPassword && (
          <TouchableOpacity
            onPress={() => setSecureEntry(!secureEntry)}
            style={styles.eyeButton}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <Text style={{ color: theme.textSecondary, fontSize: 14 }}>
              {secureEntry ? '👁' : '🔒'}
            </Text>
          </TouchableOpacity>
        )}
      </View>
      {error ? (
        <Text style={[typography.errorText, { color: palette.error[500], marginTop: spacing.xs }]}>
          {error}
        </Text>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: spacing.base,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.5,
    borderRadius: borderRadius.lg,
    paddingHorizontal: spacing.base,
    height: 52,
  },
  input: {
    flex: 1,
    height: '100%',
  },
  eyeButton: {
    paddingLeft: spacing.sm,
  },
});

export default AppInput;
