import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import ExamScheduleScreen from '../screens/Exams/ExamScheduleScreen';
import ExamDetailScreen from '../screens/Exams/ExamDetailScreen';
import AdmitCardScreen from '../screens/Exams/AdmitCardScreen';
import { useThemeStore } from '../store';
import { typography } from '../theme/typography';

export type ExamsStackParamList = {
  ExamSchedule: undefined;
  ExamDetail: { examId: string; title: string };
  AdmitCard: { studentId: string };
};

const Stack = createNativeStackNavigator<ExamsStackParamList>();

const ExamsStack: React.FC = () => {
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
        name="ExamSchedule" 
        component={ExamScheduleScreen} 
        options={{ title: 'Examinations' }} 
      />
      <Stack.Screen 
        name="ExamDetail" 
        component={ExamDetailScreen} 
        options={{ title: 'Exam Details' }} 
      />
      <Stack.Screen 
        name="AdmitCard" 
        component={AdmitCardScreen} 
        options={{ title: 'Admit Card' }} 
      />
    </Stack.Navigator>
  );
};

export default ExamsStack;
