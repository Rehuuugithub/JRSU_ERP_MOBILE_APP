import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { MaterialsStackParamList } from '../../navigation/MaterialsStack';
import { materialsApi } from '../../api/materialsApi';
import { StudyMaterial } from '../../types/materials';
import { useThemeStore } from '../../store';
import { typography } from '../../theme/typography';
import { spacing, borderRadius, shadows } from '../../theme/spacing';
import { palette } from '../../theme/colors';
import { Loader, AppButton } from '../../components';

const MaterialDetailScreen: React.FC = () => {
  const { theme } = useThemeStore();
  const route = useRoute<RouteProp<MaterialsStackParamList, 'MaterialDetail'>>();
  const navigation = useNavigation<NativeStackNavigationProp<MaterialsStackParamList>>();
  const { materialId } = route.params;

  const [material, setMaterial] = useState<StudyMaterial | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const result = await materialsApi.getMaterialById(materialId);
        setMaterial(result || null);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [materialId]);

  const getIconForCategory = (cat: string) => {
    switch (cat) {
      case 'PDF': return '📄';
      case 'Video': return '🎥';
      case 'Notes': return '📝';
      default: return '📁';
    }
  };

  if (loading) return <Loader />;
  if (!material) return (
    <View style={[styles.center, { backgroundColor: theme.background }]}>
      <Text style={[typography.body, { color: palette.error[500] }]}>Material not found.</Text>
    </View>
  );

  return (
    <View style={{ flex: 1, backgroundColor: theme.background }}>
      <ScrollView contentContainerStyle={styles.content}>
        
        <View style={[styles.headerCard, { backgroundColor: theme.surface }, shadows.sm]}>
          <View style={[styles.iconLarge, { backgroundColor: palette.primary[100] }]}>
            <Text style={{ fontSize: 40 }}>{getIconForCategory(material.category)}</Text>
          </View>
          <Text style={[typography.h2, { color: theme.textPrimary, textAlign: 'center', marginTop: spacing.md }]}>
            {material.title}
          </Text>
          <Text style={[typography.bodyMedium, { color: theme.textSecondary, marginTop: spacing.xs }]}>
            {material.subject}
          </Text>
        </View>

        <Text style={[typography.h3, { color: theme.textPrimary, marginTop: spacing.xl, marginBottom: spacing.sm }]}>
          Description
        </Text>
        <Text style={[typography.body, { color: theme.textSecondary, lineHeight: 24 }]}>
          {material.description}
        </Text>

        <View style={styles.metaContainer}>
          <View style={[styles.metaItem, { backgroundColor: theme.surface }, shadows.sm]}>
            <Text style={[typography.micro, { color: theme.textDisabled }]}>Category</Text>
            <Text style={[typography.bodyMedium, { color: theme.textPrimary, marginTop: 2 }]}>{material.category}</Text>
          </View>
          
          <View style={[styles.metaItem, { backgroundColor: theme.surface }, shadows.sm]}>
            <Text style={[typography.micro, { color: theme.textDisabled }]}>Size</Text>
            <Text style={[typography.bodyMedium, { color: theme.textPrimary, marginTop: 2 }]}>{material.size}</Text>
          </View>
        </View>

        <View style={styles.metaContainer}>
          <View style={[styles.metaItem, { backgroundColor: theme.surface }, shadows.sm]}>
            <Text style={[typography.micro, { color: theme.textDisabled }]}>Author</Text>
            <Text style={[typography.bodyMedium, { color: theme.textPrimary, marginTop: 2 }]}>{material.author}</Text>
          </View>
          
          <View style={[styles.metaItem, { backgroundColor: theme.surface }, shadows.sm]}>
            <Text style={[typography.micro, { color: theme.textDisabled }]}>Added On</Text>
            <Text style={[typography.bodyMedium, { color: theme.textPrimary, marginTop: 2 }]}>
              {new Date(material.dateAdded).toLocaleDateString()}
            </Text>
          </View>
        </View>

      </ScrollView>

      <View style={[styles.footer, { backgroundColor: theme.surface, borderTopColor: theme.border }]}>
        <AppButton 
          title={`Open ${material.category}`}
          onPress={() => navigation.navigate('PDFViewer', { url: material.url, title: material.title })}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  content: {
    padding: spacing.lg,
    paddingBottom: spacing['4xl'],
  },
  headerCard: {
    padding: spacing.xl,
    borderRadius: borderRadius.lg,
    alignItems: 'center',
  },
  iconLarge: {
    width: 80,
    height: 80,
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  metaContainer: {
    flexDirection: 'row',
    marginTop: spacing.md,
    gap: spacing.md,
  },
  metaItem: {
    flex: 1,
    padding: spacing.md,
    borderRadius: borderRadius.md,
  },
  footer: {
    padding: spacing.lg,
    borderTopWidth: 1,
  }
});

export default MaterialDetailScreen;
