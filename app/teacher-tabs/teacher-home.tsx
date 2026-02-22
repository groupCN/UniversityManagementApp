import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, Clipboard, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import QRCode from 'react-native-qrcode-svg';
import { ThemedView } from '@/components/themed-view';
import { ThemedText } from '@/components/themed-text';
import { Header } from '@/components/ui/header';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useAuth } from '../../contexts/AuthContext';

const TeacherHomeScreen = () => {
  const { user } = useAuth();
  const [qrValue, setQrValue] = useState('');
  const [sessionName, setSessionName] = useState('');

  const generateQRCode = () => {
    if (!sessionName.trim()) {
      Alert.alert('Error', 'Please enter a session name');
      return;
    }
    
    // Generate QR code value with teacher ID, session name, and timestamp
    const qrData = JSON.stringify({
      teacherId: user?.id,
      sessionId: sessionName,
      timestamp: Date.now(),
      type: 'attendance'
    });
    
    setQrValue(qrData);
  };

  const copyToClipboard = () => {
    if (qrValue) {
      Clipboard.setString(qrValue);
      Alert.alert('Success', 'QR Code data copied to clipboard!');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <Header 
        title="Teacher Dashboard" 
        subtitle={`Welcome, ${user?.firstName || 'Teacher'}!`}
      />
      
      <ScrollView style={styles.content}>
        <Card style={styles.card}>
          <View style={styles.sectionHeader}>
            <ThemedText type="subtitle">Teacher Information</ThemedText>
          </View>
          <View style={styles.infoRow}>
            <ThemedText style={styles.infoLabel}>ID:</ThemedText>
            <ThemedText style={styles.infoValue}>{user?.id || 'Not set'}</ThemedText>
          </View>
          <View style={styles.infoRow}>
            <ThemedText style={styles.infoLabel}>Name:</ThemedText>
            <ThemedText style={styles.infoValue}>{user?.firstName} {user?.lastName}</ThemedText>
          </View>
          <View style={styles.infoRow}>
            <ThemedText style={styles.infoLabel}>Email:</ThemedText>
            <ThemedText style={styles.infoValue}>{user?.email || 'Not provided'}</ThemedText>
          </View>
          <View style={styles.infoRow}>
            <ThemedText style={styles.infoLabel}>Department:</ThemedText>
            <ThemedText style={styles.infoValue}>{user?.department || 'Not assigned'}</ThemedText>
          </View>
        </Card>

        <Card style={styles.card}>
          <View style={styles.sectionHeader}>
            <ThemedText type="subtitle">Generate Attendance QR Code</ThemedText>
          </View>
          
          <Input
            label="Session Name"
            placeholder="e.g., Math 101 Lecture"
            value={sessionName}
            onChangeText={setSessionName}
          />
          
          <Button
            title="Generate QR Code"
            onPress={generateQRCode}
            style={styles.generateButton}
          />
        </Card>

        {qrValue ? (
          <Card style={styles.card}>
            <View style={styles.sectionHeader}>
              <ThemedText type="subtitle">Generated QR Code</ThemedText>
            </View>
            
            <View style={styles.qrContainer}>
              <QRCode
                value={qrValue}
                size={200}
                color='black'
                backgroundColor='white'
              />
            </View>
            
            <View style={styles.qrActions}>
              <Button
                title="Copy Data"
                onPress={copyToClipboard}
                style={styles.actionButton}
              />
              
              <Button
                title="Clear QR"
                variant="outline"
                onPress={() => setQrValue('')}
                style={[styles.actionButton, styles.secondaryButton]}
              />
            </View>
          </Card>
        ) : (
          <Card style={styles.card}>
            <ThemedText style={styles.placeholderText}>
              Your generated QR code will appear here
            </ThemedText>
          </Card>
        )}

        <Card style={styles.card}>
          <View style={styles.sectionHeader}>
            <ThemedText type="subtitle">Quick Actions</ThemedText>
          </View>
          <View style={styles.actionGrid}>
            <Button
              title="My Classes"
              variant="secondary"
              onPress={() => {}}
              style={styles.actionButton}
            />
            <Button
              title="Gradebook"
              variant="secondary"
              onPress={() => {}}
              style={styles.actionButton}
            />
            <Button
              title="Reports"
              variant="secondary"
              onPress={() => {}}
              style={styles.actionButton}
            />
          </View>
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
  generateButton: {
    marginTop: 16,
  },
  qrContainer: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 12,
    marginBottom: 16,
    alignItems: 'center',
  },
  qrActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
  actionButton: {
    flex: 1,
  },
  secondaryButton: {
    marginLeft: 8,
  },
  placeholderText: {
    textAlign: 'center',
    padding: 24,
  },
  actionGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: 12,
  },
});

export default TeacherHomeScreen;