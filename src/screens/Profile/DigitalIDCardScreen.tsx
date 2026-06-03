import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Image, ActivityIndicator } from 'react-native';
import { useThemeStore } from '../../store';
import { profileApi } from '../../api/profileApi';
import { DigitalID } from '../../types/profile';
import { resolveProfileImage } from '../../utils/imageResolver';
import { typography } from '../../theme/typography';
import { spacing, borderRadius, shadows } from '../../theme/spacing';
import { palette } from '../../theme/colors';

const DigitalIDCardScreen: React.FC = () => {
  const { theme } = useThemeStore();
  const [data, setData] = useState<DigitalID | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const result = await profileApi.getDigitalID();
        setData(result);
      } catch (err) {
        setError('Failed to load ID card.');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) {
    return (
      <View style={[styles.center, { backgroundColor: theme.background }]}>
        <ActivityIndicator size="large" color={palette.primary[500]} />
      </View>
    );
  }

  if (error || !data) {
    return (
      <View style={[styles.center, { backgroundColor: theme.background }]}>
        <Text style={[typography.bodyMedium, { color: palette.error[500] }]}>{error}</Text>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={[styles.idCard, { backgroundColor: theme.surface }, shadows.md]}>
        
        {/* Header */}
        <View style={[styles.cardHeader, { backgroundColor: palette.primary[600] }]}>
          <Text style={[typography.h4, { color: '#ffffff' }]}>Student ID Card</Text>
        </View>

        {/* Content */}
        <View style={styles.cardContent}>
          <Image source={resolveProfileImage(data.photoUrl)} style={styles.avatar} />
          
          <Text style={[typography.h3, { color: theme.textPrimary, marginTop: spacing.md }]}>
            {data.name}
          </Text>
          <Text style={[typography.caption, { color: theme.textSecondary, marginBottom: spacing.md }]}>
            {data.course}
          </Text>

          <View style={styles.detailsContainer}>
            <View style={styles.detailItem}>
              <Text style={[typography.micro, { color: theme.textSecondary }]}>ID Number</Text>
              <Text style={[typography.bodyMedium, { color: theme.textPrimary }]}>{data.studentId}</Text>
            </View>
            <View style={styles.detailItem}>
              <Text style={[typography.micro, { color: theme.textSecondary }]}>Blood Group</Text>
              <Text style={[typography.bodyMedium, { color: theme.textPrimary }]}>{data.bloodGroup}</Text>
            </View>
          </View>

          <View style={styles.detailsContainer}>
            <View style={styles.detailItem}>
              <Text style={[typography.micro, { color: theme.textSecondary }]}>Valid Until</Text>
              <Text style={[typography.bodyMedium, { color: theme.textPrimary }]}>{data.validUntil}</Text>
            </View>
          </View>
          
          {/* Fake Barcode representation */}
          <View style={styles.barcodeContainer}>
            <View style={[styles.barcode, { backgroundColor: theme.textPrimary }]} />
            <Text style={[typography.micro, { color: theme.textSecondary, marginTop: spacing.xs }]}>
              {data.barcodeData}
            </Text>
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  container: {
    flex: 1,
    padding: spacing.lg,
    justifyContent: 'center',
    alignItems: 'center',
  },
  idCard: {
    width: '100%',
    maxWidth: 350,
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
  },
  cardHeader: {
    padding: spacing.md,
    alignItems: 'center',
  },
  cardContent: {
    padding: spacing.xl,
    alignItems: 'center',
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 3,
    borderColor: palette.primary[100],
  },
  detailsContainer: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'space-between',
    marginBottom: spacing.sm,
  },
  detailItem: {
    flex: 1,
  },
  barcodeContainer: {
    marginTop: spacing.xl,
    alignItems: 'center',
    width: '100%',
  },
  barcode: {
    width: '80%',
    height: 40,
    opacity: 0.8,
  },
});

export default DigitalIDCardScreen;
