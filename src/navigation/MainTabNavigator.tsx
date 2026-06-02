/**
 * MainTabNavigator — Bottom tabs for authenticated screens
 *
 * Tabs: Home, Timetable, Notifications, Profile
 */

import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Text, StyleSheet } from 'react-native';
import HomeScreen from '../screens/Dashboard/HomeScreen';
import TimetableStack from './TimetableStack';
import NotificationsScreen from '../screens/Notifications/NotificationsScreen';
import ProfileStack from './ProfileStack';
import { useThemeStore } from '../store';
import { palette } from '../theme/colors';
import { typography } from '../theme/typography';

export type MainTabParamList = {
  Home: undefined;
  Timetable: undefined;
  Notifications: undefined;
  Profile: undefined;
};

const Tab = createBottomTabNavigator<MainTabParamList>();

const tabIcons: Record<string, string> = {
  Home: '🏠',
  Timetable: '📅',
  Notifications: '🔔',
  Profile: '👤',
};

const MainTabNavigator: React.FC = () => {
  const { theme } = useThemeStore();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerStyle: {
          backgroundColor: theme.surface,
          elevation: 0,
          shadowOpacity: 0,
          borderBottomWidth: 1,
          borderBottomColor: theme.border,
        },
        headerTitleStyle: {
          fontFamily: typography.h3.fontFamily,
          fontSize: typography.h3.fontSize,
          color: theme.textPrimary,
        },
        tabBarStyle: {
          backgroundColor: theme.surface,
          borderTopColor: theme.border,
          borderTopWidth: 1,
          height: 64,
          paddingBottom: 8,
          paddingTop: 8,
        },
        tabBarActiveTintColor: palette.primary[500],
        tabBarInactiveTintColor: theme.textDisabled,
        tabBarLabelStyle: {
          ...typography.micro,
        },
        tabBarIcon: ({ focused }) => (
          <Text style={{ fontSize: 20, opacity: focused ? 1 : 0.5 }}>
            {tabIcons[route.name]}
          </Text>
        ),
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} options={{ title: 'Dashboard' }} />
      <Tab.Screen name="Timetable" component={TimetableStack} options={{ headerShown: false }} />
      <Tab.Screen name="Notifications" component={NotificationsScreen} />
      <Tab.Screen name="Profile" component={ProfileStack} options={{ headerShown: false }} />
    </Tab.Navigator>
  );
};

export default MainTabNavigator;
