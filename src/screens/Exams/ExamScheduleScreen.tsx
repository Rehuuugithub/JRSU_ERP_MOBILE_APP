import React, { useState, useCallback } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, RefreshControl } from 'react-native';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { ExamsStackParamList } from '../../navigation/ExamsStack';
import { examsApi } from '../../api/examsApi';
import { Exam } from '../../types/exams';
import { useThemeStore } from '../../store';
import { typography } from '../../theme/typography';
import { spacing, borderRadius, shadows } from '../../theme/spacing';
import { palette } from '../../theme/colors';
import { Loader, AppButton } from '../../components';

const ExamScheduleScreen: React.FC = () => {
  const { theme } = useThemeStore();
  const navigation = useNavigation<NativeStackNavigationProp<ExamsStackParamList>>();
  
  const [activeTab, setActiveTab] = useState<'upcoming' | 'completed'>('upcoming');
  const [exams, setExams] = useState<Exam[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchExams = async () => {
    try {
      const data = await examsApi.getExams();
      setExams(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      fetchExams();
    }, [])
  );

  const upcomingList = exams.filter(e => e.status === 'upcoming').sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  const completedList = exams.filter(e => e.status === 'completed').sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const displayList = activeTab === 'upcoming' ? upcomingList : completedList;

  if (loading) return <Loader />;

  return (
    <View style={{ flex: 1, backgroundColor: theme.background }}>
      {/* Tabs */}
      <View style={[styles.tabContainer, { backgroundColor: theme.surface, borderBottomColor: theme.border }]}>
        <TouchableOpacity 
          style={[styles.tab, activeTab === 'upcoming' && { borderBottomColor: palette.primary[500] }]}
          onPress={() => setActiveTab('upcoming')}
        >
          <Text style={[typography.bodyStrong, { color: activeTab === 'upcoming' ? palette.primary[500] : theme.textSecondary }]}>
            Upcoming ({upcomingList.length})
          </Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={[styles.tab, activeTab === 'completed' && { borderBottomColor: palette.primary[500] }]}
          onPress={() => setActiveTab('completed')}
        >
          <Text style={[typography.bodyStrong, { color: activeTab === 'completed' ? palette.primary[500] : theme.textSecondary }]}>
            Past ({completedList.length})
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView 
        contentContainerStyle={styles.content}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={() => { setRefreshing(true); fetchExams(); }} />}
      >
        {displayList.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={[typography.body, { color: theme.textSecondary }]}>No {activeTab} exams scheduled.</Text>
          </View>
        ) : (
          displayList.map(item => (
            <TouchableOpacity
              key={item.id}
              style={[styles.card, { backgroundColor: theme.surface }, shadows.sm]}
              onPress={() => navigation.navigate('ExamDetail', { examId: item.id, title: item.title })}
            >
              <View style={styles.cardHeader}>
                <Text style={[typography.bodyStrong, { color: theme.textPrimary, flex: 1 }]} numberOfLines={1}>
                  {item.subject}
                </Text>
                <View style={[styles.statusBadge, { backgroundColor: palette.primary[100] }]}>
                  <Text style={[typography.micro, { color: palette.primary[600] }]}>
                    {item.title}
                  </Text>
                </View>
              </View>
              
              <View style={[styles.detailsRow, { borderTopColor: theme.border }]}>
                <View style={styles.detailItem}>
                  <Text style={{ fontSize: 16, marginRight: 6 }}>📅</Text>
                  <Text style={[typography.caption, { color: theme.textSecondary }]}>
                    {new Date(item.date).toLocaleDateString('en-US', { day: 'numeric', month: 'short' })}
                  </Text>
                </View>
                <View style={styles.detailItem}>
                  <Text style={{ fontSize: 16, marginRight: 6 }}>⏰</Text>
                  <Text style={[typography.caption, { color: theme.textSecondary }]}>
                    {item.time}
                  </Text>
                </View>
              </View>
            </TouchableOpacity>
          ))
        )}
      </ScrollView>

      {upcomingList.length > 0 && activeTab === 'upcoming' && (
        <View style={[styles.footer, { backgroundColor: theme.surface, borderTopColor: theme.border }]}>
          <AppButton 
            title="Download Admit Card"
            onPress={() => navigation.navigate('AdmitCard', { studentId: 'JRSU2023001' })}
          />
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  tabContainer: {
    flexDirection: 'row',
    borderBottomWidth: 1,
  },
  tab: {
    flex: 1,
    paddingVertical: spacing.md,
    alignItems: 'center',
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  content: {
    padding: spacing.lg,
    paddingBottom: spacing['4xl'],
  },
  emptyState: {
    padding: spacing.xl,
    alignItems: 'center',
  },
  card: {
    padding: spacing.lg,
    borderRadius: borderRadius.lg,
    marginBottom: spacing.md,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: spacing.md,
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    marginLeft: spacing.sm,
  },
  detailsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: spacing.sm,
    borderTopWidth: 1,
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: spacing.lg,
  },
  footer: {
    padding: spacing.lg,
    borderTopWidth: 1,
  }
});

export default ExamScheduleScreen;
