import React, { useState, useCallback } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useRoute, useNavigation, useFocusEffect } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { AssignmentsStackParamList } from '../../navigation/AssignmentsStack';
import { assignmentsApi } from '../../api/assignmentsApi';
import { Assignment } from '../../types/assignments';
import { useThemeStore } from '../../store';
import { typography } from '../../theme/typography';
import { spacing, borderRadius, shadows } from '../../theme/spacing';
import { palette } from '../../theme/colors';
import { Loader, AppButton } from '../../components';

const AssignmentDetailScreen: React.FC = () => {
  const { theme } = useThemeStore();
  const route = useRoute<RouteProp<AssignmentsStackParamList, 'AssignmentDetail'>>();
  const navigation = useNavigation<NativeStackNavigationProp<AssignmentsStackParamList>>();
  const { assignmentId } = route.params;

  const [assignment, setAssignment] = useState<Assignment | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchDetail = async () => {
    try {
      const result = await assignmentsApi.getAssignmentById(assignmentId);
      setAssignment(result || null);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      fetchDetail();
    }, [assignmentId])
  );

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'pending': return palette.warning[500];
      case 'submitted': return palette.info[500];
      case 'graded': return palette.success[500];
      default: return theme.textSecondary;
    }
  };

  if (loading) return <Loader />;
  if (!assignment) return (
    <View style={[styles.center, { backgroundColor: theme.background }]}>
      <Text style={[typography.body, { color: palette.error[500] }]}>Assignment not found.</Text>
    </View>
  );

  return (
    <View style={{ flex: 1, backgroundColor: theme.background }}>
      <ScrollView contentContainerStyle={styles.content}>
        
        <View style={[styles.headerCard, { backgroundColor: theme.surface }, shadows.sm]}>
          <Text style={[typography.h2, { color: theme.textPrimary, marginBottom: spacing.xs }]}>
            {assignment.title}
          </Text>
          <Text style={[typography.bodyMedium, { color: theme.textSecondary, marginBottom: spacing.lg }]}>
            {assignment.subject}
          </Text>
          
          <View style={[styles.statusBadge, { backgroundColor: getStatusColor(assignment.status) + '20' }]}>
            <Text style={[typography.bodyStrong, { color: getStatusColor(assignment.status), textTransform: 'uppercase' }]}>
              {assignment.status}
            </Text>
          </View>
        </View>

        <Text style={[typography.h3, { color: theme.textPrimary, marginTop: spacing.xl, marginBottom: spacing.sm }]}>
          Description
        </Text>
        <Text style={[typography.body, { color: theme.textSecondary, lineHeight: 24 }]}>
          {assignment.description}
        </Text>

        <View style={styles.metaContainer}>
          <View style={[styles.metaItem, { backgroundColor: theme.surface }, shadows.sm]}>
            <Text style={[typography.micro, { color: theme.textDisabled }]}>Due Date</Text>
            <Text style={[typography.bodyMedium, { marginTop: 2, color: assignment.status === 'pending' ? palette.error[500] : theme.textPrimary }]}>
              {new Date(assignment.dueDate).toLocaleDateString()}
            </Text>
          </View>
          
          {assignment.grade && (
            <View style={[styles.metaItem, { backgroundColor: theme.surface }, shadows.sm]}>
              <Text style={[typography.micro, { color: theme.textDisabled }]}>Grade</Text>
              <Text style={[typography.bodyMedium, { color: palette.success[700], marginTop: 2 }]}>
                {assignment.grade}
              </Text>
            </View>
          )}
        </View>

      </ScrollView>

      {assignment.status === 'pending' && (
        <View style={[styles.footer, { backgroundColor: theme.surface, borderTopColor: theme.border }]}>
          <AppButton 
            title="Upload Submission"
            onPress={() => navigation.navigate('Submission', { assignmentId: assignment.id, title: assignment.title })}
          />
        </View>
      )}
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
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
    alignSelf: 'flex-start',
  },
  metaContainer: {
    flexDirection: 'row',
    marginTop: spacing.xl,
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

export default AssignmentDetailScreen;
