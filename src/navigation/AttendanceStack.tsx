import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import AttendanceSummaryScreen from '../screens/Attendance/AttendanceSummaryScreen';
import SubjectAttendanceScreen from '../screens/Attendance/SubjectAttendanceScreen';
import AttendanceDetailsScreen from '../screens/Attendance/AttendanceDetailsScreen';
import { useThemeStore } from '../store';
import { typography } from '../theme/typography';

export type AttendanceStackParamList = {
  AttendanceSummary: undefined;
  SubjectAttendance: { subjectId: string; subjectName: string };
  AttendanceDetails: undefined;
};

const Stack = createNativeStackNavigator<AttendanceStackParamList>();

const AttendanceStack: React.FC = () => {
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
        name="AttendanceSummary" 
        component={AttendanceSummaryScreen} 
        options={{ title: 'Attendance' }} 
      />
      <Stack.Screen 
        name="SubjectAttendance" 
        component={SubjectAttendanceScreen} 
        options={({ route }) => ({ title: route.params.subjectName })} 
      />
      <Stack.Screen 
        name="AttendanceDetails" 
        component={AttendanceDetailsScreen} 
        options={{ title: 'Attendance History' }} 
      />
    </Stack.Navigator>
  );
};

export default AttendanceStack;
