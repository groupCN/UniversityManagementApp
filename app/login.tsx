import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, ScrollView } from 'react-native';
import { ThemedView } from '@/components/themed-view';
import { ThemedText } from '@/components/themed-text';
import { useAuth } from '../contexts/AuthContext';
import { useRouter } from 'expo-router';

const LoginScreen = () => {
  const [userId, setUserId] = useState('');
  const [role, setRole] = useState<'student' | 'teacher' | 'guest' | null>(null);
  const { login } = useAuth();
  const router = useRouter();

  const handleLogin = async () => {
    if (!userId.trim()) {
      Alert.alert('Error', 'Please enter your ID');
      return;
    }

    if (!role) {
      Alert.alert('Error', 'Please select your role');
      return;
    }

    try {
      await login(userId, role);
      // Navigate based on role
      router.replace('(tabs)');
    } catch (error) {
      Alert.alert('Login Error', 'Failed to log in. Please try again.');
      console.error(error);
    }
  };

  const handleGuestAccess = () => {
    setRole('guest');
    // For guest access, we'll use a temporary ID
    login('guest_user', 'guest');
    router.replace('(tabs)');
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <ThemedView style={styles.content}>
        <ThemedText type="title" style={styles.title}>University Management</ThemedText>
        <ThemedText type="subtitle" style={styles.subtitle}>Log in to your account</ThemedText>
        
        <View style={styles.inputContainer}>
          <Text style={styles.label}>Enter your ID:</Text>
          <TextInput
            style={styles.input}
            value={userId}
            onChangeText={setUserId}
            placeholder="Enter your student/teacher ID"
            keyboardType="default"
            autoCapitalize="none"
            editable={role !== 'guest'}
          />
        </View>

        <View style={styles.roleSelector}>
          <Text style={styles.label}>Select Role:</Text>
          
          <View style={styles.roleButtonsContainer}>
            <TouchableOpacity
              style={[styles.roleButton, role === 'student' && styles.selectedRoleButton]}
              onPress={() => setRole('student')}
            >
              <Text style={[styles.roleButtonText, role === 'student' && styles.selectedRoleButtonText]}>
                Student
              </Text>
            </TouchableOpacity>
            
            <TouchableOpacity
              style={[styles.roleButton, role === 'teacher' && styles.selectedRoleButton]}
              onPress={() => setRole('teacher')}
            >
              <Text style={[styles.roleButtonText, role === 'teacher' && styles.selectedRoleButtonText]}>
                Teacher
              </Text>
            </TouchableOpacity>
            
            <TouchableOpacity
              style={[styles.roleButton, role === 'guest' && styles.selectedRoleButton]}
              onPress={() => {
                setRole('guest');
                setUserId('guest_user');
              }}
            >
              <Text style={[styles.roleButtonText, role === 'guest' && styles.selectedRoleButtonText]}>
                Guest
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {role === 'guest' ? (
          <TouchableOpacity style={styles.loginButton} onPress={handleGuestAccess}>
            <Text style={styles.loginButtonText}>Continue as Guest</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity style={styles.loginButton} onPress={handleLogin}>
            <Text style={styles.loginButtonText}>Login</Text>
          </TouchableOpacity>
        )}
      </ThemedView>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 20,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
  },
  title: {
    textAlign: 'center',
    marginBottom: 10,
  },
  subtitle: {
    textAlign: 'center',
    marginBottom: 30,
  },
  inputContainer: {
    marginBottom: 30,
  },
  label: {
    fontSize: 16,
    marginBottom: 8,
    fontWeight: 'bold',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
  },
  roleSelector: {
    marginBottom: 30,
  },
  roleButtonsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  roleButton: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 12,
    marginHorizontal: 5,
    alignItems: 'center',
  },
  selectedRoleButton: {
    backgroundColor: '#007AFF',
    borderColor: '#007AFF',
  },
  roleButtonText: {
    fontSize: 16,
  },
  selectedRoleButtonText: {
    color: 'white',
    fontWeight: 'bold',
  },
  loginButton: {
    backgroundColor: '#007AFF',
    borderRadius: 8,
    padding: 15,
    alignItems: 'center',
  },
  loginButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default LoginScreen;