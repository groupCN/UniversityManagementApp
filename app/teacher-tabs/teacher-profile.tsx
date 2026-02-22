import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ThemedView } from '@/components/themed-view';
import { ThemedText } from '@/components/themed-text';
import { Header } from '@/components/ui/header';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useAuth } from '../../contexts/AuthContext';
import { useNavigation } from '@react-navigation/native';

const TeacherProfileScreen = () => {
  const { user, savePersonalInfo, logout } = useAuth();
  const navigation = useNavigation();
  const [firstName, setFirstName] = useState(user?.firstName || '');
  const [lastName, setLastName] = useState(user?.lastName || '');
  const [email, setEmail] = useState(user?.email || '');
  const [password, setPassword] = useState(user?.password || '');
  const [department, setDepartment] = useState(user?.department || '');

  useEffect(() => {
    if (user) {
      setFirstName(user.firstName || '');
      setLastName(user.lastName || '');
      setEmail(user.email || '');
      setPassword(user.password || '');
      setDepartment(user.department || '');
    }
  }, [user]);

  const handleSaveProfile = async () => {
    if (!firstName.trim() || !lastName.trim() || !email.trim() || !password.trim()) {
      Alert.alert('Error', 'Please fill in all required fields');
      return;
    }

    try {
      await savePersonalInfo(firstName, lastName, email, password);
      // Update department separately if needed
      Alert.alert('Success', 'Profile updated successfully!');
    } catch (error) {
      console.error('Error updating profile:', error);
      Alert.alert('Error', 'Failed to update profile. Please try again.');
    }
  };

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Logout', 
          style: 'destructive', 
          onPress: async () => {
            await logout();
            // Navigation is handled by AppNavigator
          }
        }
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <Header 
        title="My Profile" 
        subtitle="Manage your personal information"
      />
      
      <ScrollView style={styles.content}>
        <Card style={styles.card}>
          <View style={styles.sectionHeader}>
            <ThemedText type="subtitle">Personal Information</ThemedText>
          </View>
          
          <Input
            label="First Name"
            placeholder="Enter your first name"
            value={firstName}
            onChangeText={setFirstName}
          />
          
          <Input
            label="Last Name"
            placeholder="Enter your last name"
            value={lastName}
            onChangeText={setLastName}
            style={styles.inputSpacing}
          />
          
          <Input
            label="Email"
            placeholder="Enter your email"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            style={styles.inputSpacing}
          />
          
          <Input
            label="Password"
            placeholder="Enter your password"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            style={styles.inputSpacing}
          />
          
          <Input
            label="Department"
            placeholder="Enter your department"
            value={department}
            onChangeText={setDepartment}
            style={styles.inputSpacing}
          />
          
          <Button
            title="Save Changes"
            onPress={handleSaveProfile}
            style={styles.saveButton}
          />
        </Card>

        <Card style={styles.card}>
          <View style={styles.sectionHeader}>
            <ThemedText type="subtitle">Account Information</ThemedText>
          </View>
          <View style={styles.infoRow}>
            <ThemedText style={styles.infoLabel}>User ID:</ThemedText>
            <ThemedText style={styles.infoValue}>{user?.id || 'Not set'}</ThemedText>
          </View>
          <View style={styles.infoRow}>
            <ThemedText style={styles.infoLabel}>Role:</ThemedText>
            <ThemedText style={styles.infoValue}>Teacher</ThemedText>
          </View>
        </Card>

        <Card style={styles.card}>
          <View style={styles.sectionHeader}>
            <ThemedText type="subtitle">Actions</ThemedText>
          </View>
          <Button
            title="Logout"
            variant="outline"
            onPress={handleLogout}
            style={styles.logoutButton}
          />
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    padding: 16,
  },
  card: {
    marginBottom: 16,
  },
  sectionHeader: {
    marginBottom: 16,
  },
  inputSpacing: {
    marginTop: 16,
  },
  saveButton: {
    marginTop: 24,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  infoLabel: {
    fontWeight: '600',
  },
  infoValue: {
    opacity: 0.8,
  },
  logoutButton: {
    marginTop: 8,
  },
});

export default TeacherProfileScreen;