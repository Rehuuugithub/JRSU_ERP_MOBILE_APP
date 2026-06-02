import React, { useState, useCallback } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, RefreshControl } from 'react-native';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AssignmentsStackParamList } from '../../navigation/AssignmentsStack';
import { assignmentsApi } from '../../api/assignmentsApi';
import { Assignment } from '../../types/assignments';
import { useThemeStore } from '../../store';
import { typography } from '../../theme/typography';
import { spacing, borderRadius, shadows } from '../../theme/spacing';
import { palette } from '../../theme/colors';
import { Loader } from '../../components';

const AssignmentListScreen: React.FC = () => {
  const { theme } = useThemeStore();
  const navigation = useNavigation<NativeStackNavigationProp<AssignmentsStackParamList>>();
  
  const [activeTab, setActiveTab] = useState<'pending' | 'completed'>('pending');
  const [assignments, setAssignments] = useState<Assignment[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchAssignments = async () => {
    try {
      const data = await assignmentsApi.getAssignments();
      setAssignments(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      fetchAssignments();
    }, [])
  );

  const pendingList = assignments.filter(a => a.status === 'pending');
  const completedList = assignments.filter(a => a.status === 'submitted' || a.status === 'graded');

  const displayList = activeTab === 'pending' ? pendingList : completedList;

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'pending': return palette.warning[500];
      case 'submitted': return palette.info[500];
      case 'graded': return palette.success[500];
      default: return theme.textSecondary;
    }
  };

  if (loading) return <Loader />;

  return (
    <View style={{ flex: 1, backgroundColor: theme.background }}>
      {/* Tabs */}
      <View style={[styles.tabContainer, { backgroundColor: theme.surface, borderBottomColor: theme.border }]}>
        <TouchableOpacity 
          style={[styles.tab, activeTab === 'pending' && { borderBottomColor: palette.primary[500] }]}
          onPress={() => setActiveTab('pending')}
        >
          <Text style={[typography.bodyStrong, { color: activeTab === 'pending' ? palette.primary[500] : theme.textSecondary }]}>
            Pending ({pendingList.length})
          </Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={[styles.tab, activeTab === 'completed' && { borderBottomColor: palette.primary[500] }]}
          onPress={() => setActiveTab('completed')}
        >
          <Text style={[typography.bodyStrong, { color: activeTab === 'completed' ? palette.primary[500] : theme.textSecondary }]}>
            Completed ({completedList.length})
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView 
        contentContainerStyle={styles.content}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={() => { setRefreshing(true); fetchAssignments(); }} />}
      >
        {displayList.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={[typography.body, { color: theme.textSecondary }]}>No {activeTab} assignments.</Text>
          </View>
        ) : (
          displayList.map(item => (
            <TouchableOpacity
              key={item.id}
              style={[styles.card, { backgroundColor: theme.surface }, shadows.sm]}
              onPress={() => navigation.navigate('AssignmentDetail', { assignmentId: item.id, title: item.title })}
            >
              <View style={styles.cardHeader}>
                <Text style={[typography.bodyStrong, { color: theme.textPrimary, flex: 1 }]} numberOfLines={1}>
                  {item.title}
                </Text>
                <View style={[styles.statusBadge, { backgroundColor: getStatusColor(item.status) + '20' }]}>
                  <Text style={[typography.micro, { color: getStatusColor(item.status), textTransform: 'capitalize' }]}>
                    {item.status}
                  </Text>
                </View>
              </View>
              
              <Text style={[typography.caption, { color: theme.textSecondary, marginBottom: spacing.md }]}>
                {item.subject}
              </Text>
              
              <View style={[styles.dateRow, { borderTopColor: theme.border }]}>
                <Text style={{ fontSize: 16, marginRight: 6 }}>📅</Text>
                <Text style={[typography.caption, { color: activeTab === 'pending' ? palette.error[500] : theme.textSecondary }]}>
                  Due: {new Date(item.dueDate).toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' })}
                </Text>
                
                {item.grade && (
                  <Text style={[typography.captionStrong, { color: palette.success[700], marginLeft: 'auto' }]}>
                    Grade: {item.grade}
                  </Text>
                )}
              </View>
            </TouchableOpacity>
          ))
        )}
      </ScrollView>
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
    paddingBottom: spacing['3xl'],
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
    marginBottom: 4,
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    marginLeft: spacing.sm,
  },
  dateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: spacing.sm,
    borderTopWidth: 1,
  },
});

export default AssignmentListScreen;
