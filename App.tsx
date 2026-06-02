/**
 * App.tsx — Entry Point
 *
 * Student Admission to Graduation Management System
 * Loads Inter font, initializes theme, and renders
 * the conditional RootNavigator.
 */

import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { ActivityIndicator, View } from 'react-native';
import {
  useFonts,
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
  Inter_700Bold,
} from '@expo-google-fonts/inter';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { RootNavigator } from './src/navigation';
import { useThemeStore } from './src/store';

export default function App() {
  const [fontsLoaded] = useFonts({
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
    Inter_700Bold,
  });

  const statusBarStyle = useThemeStore((s) => s.theme.statusBar);

  if (!fontsLoaded) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <SafeAreaProvider>
      <StatusBar style={statusBarStyle === 'dark-content' ? 'dark' : 'light'} />
      <RootNavigator />
    </SafeAreaProvider>
  );
}
