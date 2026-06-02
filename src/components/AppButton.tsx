/**
 * AppButton — Primary call-to-action component
 *
 * Variants: primary, secondary, outline, text
 * States: default, pressed, disabled, loading
 */

import React from 'react';
import {
  TouchableOpacity,
  Text,
  ActivityIndicator,
  StyleSheet,
  ViewStyle,
  TextStyle,
} from 'react-native';
import { palette } from '../theme/colors';
import { typography } from '../theme/typography';
import { borderRadius, spacing } from '../theme/spacing';
import { useThemeStore } from '../store';

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'text';

interface AppButtonProps {
  title: string;
  onPress: () => void;
  variant?: ButtonVariant;
  loading?: boolean;
  disabled?: boolean;
  style?: ViewStyle;
}

const AppButton: React.FC<AppButtonProps> = ({
  title,
  onPress,
  variant = 'primary',
  loading = false,
  disabled = false,
  style,
}) => {
  const { theme, isDark } = useThemeStore();
  const isDisabled = disabled || loading;

  const getContainerStyle = (): ViewStyle => {
    const base: ViewStyle = {
      height: 52,
      borderRadius: borderRadius.lg,
      justifyContent: 'center',
      alignItems: 'center',
      paddingHorizontal: spacing.xl,
    };

    switch (variant) {
      case 'primary':
        return {
          ...base,
          backgroundColor: isDisabled ? palette.gray[300] : palette.primary[500],
        };
      case 'secondary':
        return {
          ...base,
          backgroundColor: isDisabled ? palette.gray[300] : palette.secondary[500],
        };
      case 'outline':
        return {
          ...base,
          backgroundColor: 'transparent',
          borderWidth: 1.5,
          borderColor: isDisabled ? palette.gray[300] : palette.primary[500],
        };
      case 'text':
        return {
          ...base,
          backgroundColor: 'transparent',
        };
      default:
        return base;
    }
  };

  const getTextStyle = (): TextStyle => {
    switch (variant) {
      case 'primary':
      case 'secondary':
        return { ...typography.button, color: palette.white };
      case 'outline':
        return { ...typography.button, color: isDisabled ? palette.gray[400] : palette.primary[500] };
      case 'text':
        return { ...typography.button, color: isDisabled ? palette.gray[400] : palette.primary[500] };
      default:
        return { ...typography.button, color: palette.white };
    }
  };

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={isDisabled}
      activeOpacity={0.8}
      style={[getContainerStyle(), style]}
    >
      {loading ? (
        <ActivityIndicator
          color={variant === 'primary' || variant === 'secondary' ? palette.white : palette.primary[500]}
        />
      ) : (
        <Text style={getTextStyle()}>{title}</Text>
      )}
    </TouchableOpacity>
  );
};

export default AppButton;
