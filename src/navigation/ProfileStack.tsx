import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import ProfileScreen from '../screens/Profile/ProfileScreen';
import AcademicInfoScreen from '../screens/Profile/AcademicInfoScreen';
import DigitalIDCardScreen from '../screens/Profile/DigitalIDCardScreen';
import { useThemeStore } from '../store';
import { typography } from '../theme/typography';

export type ProfileStackParamList = {
  ProfileHome: undefined;
  AcademicInfo: undefined;
  DigitalIDCard: undefined;
};

const Stack = createNativeStackNavigator<ProfileStackParamList>();

const ProfileStack: React.FC = () => {
  const { theme } = useThemeStore();

  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: theme.surface,
        },
        headerTintColor: theme.textPrimary,
        headerTitleStyle: {
          fontFamily: typography.h3.fontFamily,
          fontSize: typography.h3.fontSize,
        },
        headerShadowVisible: false,
        contentStyle: { backgroundColor: theme.background },
      }}
    >
      <Stack.Screen 
        name="ProfileHome" 
        component={ProfileScreen} 
        options={{ title: 'Profile' }} 
      />
      <Stack.Screen 
        name="AcademicInfo" 
        component={AcademicInfoScreen} 
        options={{ title: 'Academic Info' }} 
      />
      <Stack.Screen 
        name="DigitalIDCard" 
        component={DigitalIDCardScreen} 
        options={{ title: 'Digital ID Card' }} 
      />
    </Stack.Navigator>
  );
};

export default ProfileStack;
