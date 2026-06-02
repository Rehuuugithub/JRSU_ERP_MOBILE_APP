import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ActivityIndicator, Alert } from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { AssignmentsStackParamList } from '../../navigation/AssignmentsStack';
import { assignmentsApi } from '../../api/assignmentsApi';
import { useThemeStore } from '../../store';
import { typography } from '../../theme/typography';
import { spacing, borderRadius, shadows } from '../../theme/spacing';
import { palette } from '../../theme/colors';
import { AppButton } from '../../components';

const SubmissionScreen: React.FC = () => {
  const { theme } = useThemeStore();
  const route = useRoute<RouteProp<AssignmentsStackParamList, 'Submission'>>();
  const navigation = useNavigation<NativeStackNavigationProp<AssignmentsStackParamList>>();
  const { assignmentId, title } = route.params;

  const [selectedFile, setSelectedFile] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);

  const simulateFileSelection = () => {
    // In a real app, we would use expo-document-picker here
    setSelectedFile('my_submission.pdf');
  };

  const handleUpload = async () => {
    if (!selectedFile) return;

    setUploading(true);
    try {
      await assignmentsApi.submitAssignment(assignmentId, selectedFile);
      Alert.alert("Success", "Your assignment has been submitted successfully.", [
        { text: "OK", onPress: () => navigation.goBack() }
      ]);
    } catch (err) {
      Alert.alert("Error", "Failed to submit assignment.");
    } finally {
      setUploading(false);
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <Text style={[typography.h3, { color: theme.textPrimary, marginBottom: spacing.md }]}>
        {title}
      </Text>
      <Text style={[typography.body, { color: theme.textSecondary, marginBottom: spacing.xl }]}>
        Please select your completed work to upload. Accepted formats: PDF, DOCX, ZIP.
      </Text>

      <TouchableOpacity 
        style={[styles.uploadBox, { backgroundColor: theme.surface, borderColor: theme.border }]}
        onPress={simulateFileSelection}
        disabled={uploading}
      >
        <Text style={{ fontSize: 48, marginBottom: spacing.sm }}>{selectedFile ? '📄' : '📤'}</Text>
        <Text style={[typography.bodyMedium, { color: theme.textPrimary }]}>
          {selectedFile ? selectedFile : 'Tap to browse files'}
        </Text>
      </TouchableOpacity>

      <View style={{ flex: 1 }} />

      <View style={[styles.footer, { backgroundColor: theme.surface, borderTopColor: theme.border }]}>
        <AppButton 
          title={uploading ? "Uploading..." : "Submit Assignment"}
          onPress={handleUpload}
          disabled={!selectedFile || uploading}
        />
      </View>

      {uploading && (
        <View style={styles.overlay}>
          <ActivityIndicator size="large" color={palette.primary[500]} />
          <Text style={[typography.bodyStrong, { color: palette.primary[500], marginTop: spacing.md }]}>
            Uploading...
          </Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: spacing.lg,
  },
  uploadBox: {
    borderWidth: 2,
    borderStyle: 'dashed',
    borderRadius: borderRadius.lg,
    padding: spacing.xl,
    alignItems: 'center',
    justifyContent: 'center',
    height: 200,
  },
  footer: {
    padding: spacing.lg,
    marginHorizontal: -spacing.lg,
    marginBottom: -spacing.lg,
    borderTopWidth: 1,
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.6)',
    alignItems: 'center',
    justifyContent: 'center',
  }
});

export default SubmissionScreen;
