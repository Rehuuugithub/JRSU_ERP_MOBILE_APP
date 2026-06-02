import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { useRoute } from '@react-navigation/native';
import { RouteProp } from '@react-navigation/native';
import { MaterialsStackParamList } from '../../navigation/MaterialsStack';
import { useThemeStore } from '../../store';
import { typography } from '../../theme/typography';
import { spacing } from '../../theme/spacing';
import { palette } from '../../theme/colors';

const PDFViewerScreen: React.FC = () => {
  const { theme } = useThemeStore();
  const route = useRoute<RouteProp<MaterialsStackParamList, 'PDFViewer'>>();
  const { url, title } = route.params;

  const [loading, setLoading] = useState(true);

  // Simulate loading the PDF
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      {loading ? (
        <View style={styles.center}>
          <ActivityIndicator size="large" color={palette.primary[500]} />
          <Text style={[typography.bodyMedium, { color: theme.textSecondary, marginTop: spacing.md }]}>
            Loading document...
          </Text>
        </View>
      ) : (
        <View style={styles.center}>
          <Text style={{ fontSize: 64, marginBottom: spacing.lg }}>📄</Text>
          <Text style={[typography.h3, { color: theme.textPrimary, textAlign: 'center', marginBottom: spacing.sm }]}>
            {title}
          </Text>
          <Text style={[typography.body, { color: theme.textSecondary, textAlign: 'center', paddingHorizontal: spacing.xl }]}>
            This is a simulated document viewer. In a production environment, this would render the actual document from:
          </Text>
          <Text style={[typography.caption, { color: palette.primary[600], marginTop: spacing.md }]}>
            {url}
          </Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default PDFViewerScreen;
