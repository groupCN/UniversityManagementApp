import React, { useEffect } from 'react';
import { useRouter, useSegments } from 'expo-router';
import { useAuth } from '../contexts/AuthContext';

const RouteGuard = ({ children }: { children: React.ReactNode }) => {
  const { isAuthenticated, isLoading } = useAuth();
  const segments = useSegments();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading) {
      const inAuthGroup = segments[0] === '';
      
      if (!isAuthenticated && inAuthGroup) {
        // Redirect to login screen
        router.replace('/login');
      } else if (isAuthenticated && !inAuthGroup) {
        // If authenticated and trying to access login screen, redirect to home
        router.replace('(tabs)');
      }
    }
  }, [isAuthenticated, isLoading, segments, router]);

  return <>{children}</>;
};

export default RouteGuard;