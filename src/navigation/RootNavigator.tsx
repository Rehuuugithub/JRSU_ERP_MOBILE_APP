/**
 * RootNavigator — Conditional navigation based on auth state
 *
 * If authenticated → MainTabNavigator
 * If not → AuthStack
 */

import React, { useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { useAuthStore } from '../store';
import { Loader } from '../components';
import AuthStack from './AuthStack';
import AppStack from './AppStack';

const RootNavigator: React.FC = () => {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const isLoading = useAuthStore((s) => s.isLoading);
  const restoreSession = useAuthStore((s) => s.restoreSession);

  useEffect(() => {
    restoreSession();
  }, []);

  if (isLoading) return <Loader />;

  return (
    <NavigationContainer>
      {isAuthenticated ? <AppStack /> : <AuthStack />}
    </NavigationContainer>
  );
};

export default RootNavigator;
