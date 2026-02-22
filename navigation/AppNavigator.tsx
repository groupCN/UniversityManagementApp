import { createStackNavigator } from '@react-navigation/stack';
import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import AuthNavigator from './AuthNavigator';
import GuestTabNavigator from './GuestTabNavigator';
import StudentTabNavigator from './StudentTabNavigator';
import TeacherTabNavigator from './TeacherTabNavigator';

export type RootStackParamList = {
  Auth: undefined;
  StudentTabs: undefined;
  TeacherTabs: undefined;
  GuestTabs: undefined;
};

const Stack = createStackNavigator<RootStackParamList>();

const AppNavigator = () => {
  const { isAuthenticated, user, isLoading } = useAuth();

  if (isLoading) {
    return null; // Show loading screen while checking auth state
  }

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {!isAuthenticated ? (
        <Stack.Screen name="Auth" component={AuthNavigator} />
      ) : user?.role === 'student' ? (
        <Stack.Screen name="StudentTabs" component={StudentTabNavigator} />
      ) : user?.role === 'teacher' ? (
        <Stack.Screen name="TeacherTabs" component={TeacherTabNavigator} />
      ) : (
        <Stack.Screen name="GuestTabs" component={GuestTabNavigator} />
      )}
    </Stack.Navigator>
  );
};

export default AppNavigator;