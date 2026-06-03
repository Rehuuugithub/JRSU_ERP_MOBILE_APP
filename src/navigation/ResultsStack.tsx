import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import ResultsOverviewScreen from '../screens/Results/ResultsOverviewScreen';
import SemesterDetailScreen from '../screens/Results/SemesterDetailScreen';
import { useThemeStore } from '../store';
import { typography } from '../theme/typography';

export type ResultsStackParamList = {
  ResultsOverview: undefined;
  SemesterDetail: { semester: number };
};

const Stack = createNativeStackNavigator<ResultsStackParamList>();

const ResultsStack: React.FC = () => {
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
        name="ResultsOverview"
        component={ResultsOverviewScreen}
        options={{ title: 'Results' }}
      />
      <Stack.Screen
        name="SemesterDetail"
        component={SemesterDetailScreen}
        options={{ title: 'Semester Results' }}
      />
    </Stack.Navigator>
  );
};

export default ResultsStack;
