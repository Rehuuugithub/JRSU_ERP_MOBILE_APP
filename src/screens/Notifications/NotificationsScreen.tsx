/**
 * NotificationsScreen — Full notification list
 */

import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { useThemeStore } from '../../store';
import { NotificationCard, Loader } from '../../components';
import { mockApi } from '../../api/mockApi';
import { typography } from '../../theme/typography';
import { spacing } from '../../theme/spacing';

const NotificationsScreen: React.FC = () => {
  const { theme } = useThemeStore();
  const [notifications, setNotifications] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const data = await mockApi.getNotifications();
      setNotifications(data);
      setLoading(false);
    })();
  }, []);

  if (loading) return <Loader />;

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <FlatList
        data={notifications}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => <NotificationCard {...item} />}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={{ fontSize: 48 }}>🔔</Text>
            <Text style={[typography.h3, { color: theme.textPrimary, marginTop: spacing.md }]}>
              All Caught Up!
            </Text>
            <Text style={[typography.caption, { color: theme.textSecondary }]}>
              No new notifications.
            </Text>
          </View>
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  list: { padding: spacing.lg, paddingBottom: spacing['3xl'] },
  empty: { alignItems: 'center', marginTop: spacing['3xl'] },
});

export default NotificationsScreen;
