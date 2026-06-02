/**
 * Loader — Full screen loading indicator
 */

import React from 'react';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import { palette } from '../theme/colors';
import { useThemeStore } from '../store';

const Loader: React.FC = () => {
  const { theme } = useThemeStore();

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <ActivityIndicator size="large" color={palette.primary[500]} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default Loader;
