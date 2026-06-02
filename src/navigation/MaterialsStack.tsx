import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import StudyMaterialScreen from '../screens/Materials/StudyMaterialScreen';
import MaterialDetailScreen from '../screens/Materials/MaterialDetailScreen';
import PDFViewerScreen from '../screens/Materials/PDFViewerScreen';
import { useThemeStore } from '../store';
import { typography } from '../theme/typography';

export type MaterialsStackParamList = {
  StudyMaterialList: undefined;
  MaterialDetail: { materialId: string; title: string };
  PDFViewer: { url: string; title: string };
};

const Stack = createNativeStackNavigator<MaterialsStackParamList>();

const MaterialsStack: React.FC = () => {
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
        name="StudyMaterialList" 
        component={StudyMaterialScreen} 
        options={{ title: 'Study Materials' }} 
      />
      <Stack.Screen 
        name="MaterialDetail" 
        component={MaterialDetailScreen} 
        options={{ title: 'Details' }} 
      />
      <Stack.Screen 
        name="PDFViewer" 
        component={PDFViewerScreen} 
        options={({ route }) => ({ title: route.params.title })} 
      />
    </Stack.Navigator>
  );
};

export default MaterialsStack;
