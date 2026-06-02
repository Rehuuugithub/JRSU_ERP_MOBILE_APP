import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import AssignmentListScreen from '../screens/Assignments/AssignmentListScreen';
import AssignmentDetailScreen from '../screens/Assignments/AssignmentDetailScreen';
import SubmissionScreen from '../screens/Assignments/SubmissionScreen';
import { useThemeStore } from '../store';
import { typography } from '../theme/typography';

export type AssignmentsStackParamList = {
  AssignmentList: undefined;
  AssignmentDetail: { assignmentId: string; title: string };
  Submission: { assignmentId: string; title: string };
};

const Stack = createNativeStackNavigator<AssignmentsStackParamList>();

const AssignmentsStack: React.FC = () => {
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
        name="AssignmentList" 
        component={AssignmentListScreen} 
        options={{ title: 'Assignments' }} 
      />
      <Stack.Screen 
        name="AssignmentDetail" 
        component={AssignmentDetailScreen} 
        options={{ title: 'Assignment Details' }} 
      />
      <Stack.Screen 
        name="Submission" 
        component={SubmissionScreen} 
        options={{ title: 'Submit Work' }} 
      />
    </Stack.Navigator>
  );
};

export default AssignmentsStack;
