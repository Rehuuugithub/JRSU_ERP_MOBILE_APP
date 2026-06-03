import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import MainTabNavigator from './MainTabNavigator';
import AttendanceStack from './AttendanceStack';
import MaterialsStack from './MaterialsStack';
import AssignmentsStack from './AssignmentsStack';
import ExamsStack from './ExamsStack';
import ResultsStack from './ResultsStack';

export type AppStackParamList = {
  MainTabs: undefined;
  Attendance: undefined;
  Materials: undefined;
  Assignments: undefined;
  Exams: undefined;
  Results: undefined;
};

const Stack = createNativeStackNavigator<AppStackParamList>();

const AppStack: React.FC = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="MainTabs" component={MainTabNavigator} />
      <Stack.Screen name="Attendance" component={AttendanceStack} />
      <Stack.Screen name="Materials" component={MaterialsStack} />
      <Stack.Screen name="Assignments" component={AssignmentsStack} />
      <Stack.Screen name="Exams" component={ExamsStack} />
      <Stack.Screen name="Results" component={ResultsStack} />
    </Stack.Navigator>
  );
};

export default AppStack;
