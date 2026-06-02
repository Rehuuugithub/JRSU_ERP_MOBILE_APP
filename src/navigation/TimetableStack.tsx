import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import DailyTimetableScreen from '../screens/Timetable/DailyTimetableScreen';
import WeeklyTimetableScreen from '../screens/Timetable/WeeklyTimetableScreen';
import ClassDetailScreen from '../screens/Timetable/ClassDetailScreen';
import { useThemeStore } from '../store';
import { typography } from '../theme/typography';

export type TimetableStackParamList = {
  DailyTimetable: undefined;
  WeeklyTimetable: undefined;
  ClassDetail: { classId: string; subject: string };
};

const Stack = createNativeStackNavigator<TimetableStackParamList>();

const TimetableStack: React.FC = () => {
  const { theme } = useThemeStore();

  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: theme.surface },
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
        name="DailyTimetable" 
        component={DailyTimetableScreen} 
        options={{ title: 'Schedule' }} 
      />
      <Stack.Screen 
        name="WeeklyTimetable" 
        component={WeeklyTimetableScreen} 
        options={{ title: 'Schedule' }} 
      />
      <Stack.Screen 
        name="ClassDetail" 
        component={ClassDetailScreen} 
        options={({ route }) => ({ title: route.params.subject })} 
      />
    </Stack.Navigator>
  );
};

export default TimetableStack;
