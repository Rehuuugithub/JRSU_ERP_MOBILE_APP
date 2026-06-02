import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { MaterialsStackParamList } from '../../navigation/MaterialsStack';
import { materialsApi } from '../../api/materialsApi';
import { StudyMaterial } from '../../types/materials';
import { useThemeStore } from '../../store';
import { typography } from '../../theme/typography';
import { spacing, borderRadius, shadows } from '../../theme/spacing';
import { palette } from '../../theme/colors';
import { Loader } from '../../components';

const categories = ['All', 'PDF', 'Notes', 'Video', 'Document'];

const StudyMaterialScreen: React.FC = () => {
  const { theme } = useThemeStore();
  const navigation = useNavigation<NativeStackNavigationProp<MaterialsStackParamList>>();
  
  const [materials, setMaterials] = useState<StudyMaterial[]>([]);
  const [filteredMaterials, setFilteredMaterials] = useState<StudyMaterial[]>([]);
  const [loading, setLoading] = useState(true);
  
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await materialsApi.getMaterials();
        setMaterials(data);
        setFilteredMaterials(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  useEffect(() => {
    let result = materials;
    
    if (selectedCategory !== 'All') {
      result = result.filter(m => m.category === selectedCategory);
    }
    
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      result = result.filter(m => 
        m.title.toLowerCase().includes(q) || 
        m.subject.toLowerCase().includes(q)
      );
    }
    
    setFilteredMaterials(result);
  }, [searchQuery, selectedCategory, materials]);

  const getIconForCategory = (cat: string) => {
    switch (cat) {
      case 'PDF': return '📄';
      case 'Video': return '🎥';
      case 'Notes': return '📝';
      default: return '📁';
    }
  };

  if (loading) return <Loader />;

  return (
    <View style={{ flex: 1, backgroundColor: theme.background }}>
      <View style={styles.headerArea}>
        <TextInput
          style={[styles.searchInput, { backgroundColor: theme.surface, color: theme.textPrimary, borderColor: theme.border }]}
          placeholder="Search materials..."
          placeholderTextColor={theme.textDisabled}
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
        
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterScroll}>
          {categories.map(cat => (
            <TouchableOpacity
              key={cat}
              style={[
                styles.filterChip,
                { backgroundColor: selectedCategory === cat ? palette.primary[500] : theme.surface },
                selectedCategory !== cat && { borderWidth: 1, borderColor: theme.border }
              ]}
              onPress={() => setSelectedCategory(cat)}
            >
              <Text style={[
                typography.captionStrong,
                { color: selectedCategory === cat ? '#fff' : theme.textSecondary }
              ]}>
                {cat}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {filteredMaterials.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={[typography.body, { color: theme.textSecondary }]}>No materials found.</Text>
          </View>
        ) : (
          filteredMaterials.map(mat => (
            <TouchableOpacity
              key={mat.id}
              style={[styles.card, { backgroundColor: theme.surface }, shadows.sm]}
              onPress={() => navigation.navigate('MaterialDetail', { materialId: mat.id, title: mat.title })}
            >
              <View style={[styles.iconContainer, { backgroundColor: palette.primary[100] }]}>
                <Text style={styles.icon}>{getIconForCategory(mat.category)}</Text>
              </View>
              
              <View style={styles.details}>
                <Text style={[typography.bodyMedium, { color: theme.textPrimary }]} numberOfLines={2}>
                  {mat.title}
                </Text>
                <Text style={[typography.caption, { color: theme.textSecondary, marginTop: 4 }]}>
                  {mat.subject}
                </Text>
                <View style={styles.metaRow}>
                  <Text style={[typography.micro, { color: palette.primary[600] }]}>{mat.category}</Text>
                  <Text style={[typography.micro, { color: theme.textDisabled }]}> • {mat.size}</Text>
                </View>
              </View>
            </TouchableOpacity>
          ))
        )}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  headerArea: {
    padding: spacing.lg,
    paddingBottom: spacing.sm,
  },
  searchInput: {
    ...typography.body,
    height: 48,
    borderRadius: borderRadius.md,
    paddingHorizontal: spacing.md,
    borderWidth: 1,
    marginBottom: spacing.md,
  },
  filterScroll: {
    flexGrow: 0,
    marginBottom: spacing.xs,
  },
  filterChip: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: 20,
    marginRight: spacing.sm,
  },
  content: {
    padding: spacing.lg,
    paddingBottom: spacing['3xl'],
  },
  emptyState: {
    padding: spacing.xl,
    alignItems: 'center',
  },
  card: {
    flexDirection: 'row',
    padding: spacing.md,
    borderRadius: borderRadius.lg,
    marginBottom: spacing.md,
    alignItems: 'center',
  },
  iconContainer: {
    width: 50,
    height: 50,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  icon: {
    fontSize: 24,
  },
  details: {
    flex: 1,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: spacing.xs,
  },
});

export default StudyMaterialScreen;
