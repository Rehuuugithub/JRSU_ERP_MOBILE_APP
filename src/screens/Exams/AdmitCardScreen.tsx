import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Alert } from 'react-native';
import { useThemeStore, useAuthStore } from '../../store';
import { typography } from '../../theme/typography';
import { spacing, borderRadius, shadows } from '../../theme/spacing';
import { palette } from '../../theme/colors';
import { AppButton } from '../../components';
import { UNIVERSITY } from '../../constants/university';

const AdmitCardScreen: React.FC = () => {
  const { theme } = useThemeStore();
  const user = useAuthStore(s => s.user);

  const [downloading, setDownloading] = useState(false);

  const handleDownload = () => {
    setDownloading(true);
    setTimeout(() => {
      setDownloading(false);
      Alert.alert("Downloaded", "Admit Card has been saved to your device as a PDF.");
    }, 2000);
  };

  return (
    <View style={{ flex: 1, backgroundColor: theme.background }}>
      <ScrollView contentContainerStyle={styles.content}>
        
        <View style={[styles.admitCard, { backgroundColor: '#fff' }, shadows.md]}>
          
          {/* Header */}
          <View style={[styles.cardHeader, { borderBottomColor: palette.primary[500] }]}>
            <Text style={{ fontSize: 32, marginBottom: spacing.xs }}>🛡️</Text>
            <Text style={[typography.h3, { color: palette.primary[900], textAlign: 'center' }]}>
              {UNIVERSITY.name}
            </Text>
            <Text style={[typography.captionStrong, { color: palette.primary[600], marginTop: 2 }]}>
              Admit Card - Mid Term Examination
            </Text>
          </View>

          {/* Student Info */}
          <View style={styles.infoSection}>
            <View style={styles.infoRow}>
              <View style={styles.infoBlock}>
                <Text style={[typography.micro, { color: palette.gray[500] }]}>Student Name</Text>
                <Text style={[typography.bodyStrong, { color: palette.gray[900] }]}>{user?.firstName} {user?.lastName}</Text>
              </View>
              <View style={styles.infoBlock}>
                <Text style={[typography.micro, { color: palette.gray[500] }]}>Enrollment No.</Text>
                <Text style={[typography.bodyStrong, { color: palette.gray[900] }]}>{user?.id}</Text>
              </View>
            </View>

            <View style={styles.infoRow}>
              <View style={styles.infoBlock}>
                <Text style={[typography.micro, { color: palette.gray[500] }]}>Program</Text>
                <Text style={[typography.bodyStrong, { color: palette.gray[900] }]}>{user?.course}</Text>
              </View>
              <View style={styles.infoBlock}>
                <Text style={[typography.micro, { color: palette.gray[500] }]}>Semester</Text>
                <Text style={[typography.bodyStrong, { color: palette.gray[900] }]}>Semester {user?.semester}</Text>
              </View>
            </View>
          </View>

          {/* Instructions */}
          <View style={[styles.instructions, { backgroundColor: palette.gray[100] }]}>
            <Text style={[typography.captionStrong, { color: palette.gray[800], marginBottom: spacing.xs }]}>
              Important Instructions:
            </Text>
            <Text style={[typography.micro, { color: palette.gray[700], marginBottom: 4 }]}>
              1. Carry a valid Government ID along with this Admit Card.
            </Text>
            <Text style={[typography.micro, { color: palette.gray[700], marginBottom: 4 }]}>
              2. Electronic devices are strictly prohibited in the Cyber Block.
            </Text>
            <Text style={[typography.micro, { color: palette.gray[700] }]}>
              3. Report to the examination hall 30 minutes before commencement.
            </Text>
          </View>

          {/* Signatures */}
          <View style={styles.signatureRow}>
            <View style={styles.signatureBox}>
              <View style={styles.signatureLine} />
              <Text style={[typography.micro, { color: palette.gray[600] }]}>Student Signature</Text>
            </View>
            <View style={styles.signatureBox}>
              <View style={styles.signatureLine} />
              <Text style={[typography.micro, { color: palette.gray[600] }]}>Controller of Exams</Text>
            </View>
          </View>

        </View>

      </ScrollView>

      <View style={[styles.footer, { backgroundColor: theme.surface, borderTopColor: theme.border }]}>
        <AppButton 
          title={downloading ? "Generating PDF..." : "Download as PDF"}
          onPress={handleDownload}
          disabled={downloading}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  content: {
    padding: spacing.lg,
    paddingBottom: spacing['4xl'],
  },
  admitCard: {
    borderRadius: borderRadius.md,
    borderWidth: 1,
    borderColor: palette.gray[200],
    overflow: 'hidden',
  },
  cardHeader: {
    alignItems: 'center',
    padding: spacing.lg,
    borderBottomWidth: 4,
  },
  infoSection: {
    padding: spacing.lg,
  },
  infoRow: {
    flexDirection: 'row',
    marginBottom: spacing.md,
  },
  infoBlock: {
    flex: 1,
  },
  instructions: {
    padding: spacing.md,
    marginHorizontal: spacing.md,
    borderRadius: borderRadius.sm,
  },
  signatureRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: spacing.xl,
    marginTop: spacing.md,
  },
  signatureBox: {
    alignItems: 'center',
    width: 100,
  },
  signatureLine: {
    width: '100%',
    height: 1,
    backgroundColor: palette.gray[400],
    marginBottom: 4,
  },
  footer: {
    padding: spacing.lg,
    borderTopWidth: 1,
  }
});

export default AdmitCardScreen;
