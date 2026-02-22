import { ThemedText } from "@/components/themed-text";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Header } from "@/components/ui/header";
import { Input } from "@/components/ui/input";
import React, { useState } from "react";
import {
    Alert,
    Clipboard,
    Share,
    StyleSheet,
    View
} from "react-native";
import QRCode from "react-native-qrcode-svg";
import { SafeAreaView } from "react-native-safe-area-context";
import { useAuth } from "../../contexts/AuthContext";
import { useNotifications } from "../../contexts/NotificationContext";

const TeacherQRScreen = () => {
  const { user } = useAuth();
  const { addNotification } = useNotifications();
  const [sessionName, setSessionName] = useState("");
  const [qrData, setQrData] = useState("");
  const [generatedQR, setGeneratedQR] = useState(false);

  const generateQRCode = () => {
    if (!sessionName.trim()) {
      Alert.alert("Error", "Please enter a session name");
      return;
    }

    // Generate QR data with session info and timestamp
    const qrContent = JSON.stringify({
      sessionId: `session_${Date.now()}`,
      teacherId: user?.id,
      sessionName: sessionName,
      timestamp: new Date().toISOString(),
      department: user?.department,
    });

    setQrData(qrContent);
    setGeneratedQR(true);
    
    // Add notification about QR generation
    addNotification(
      `QR code generated for: ${sessionName}`,
      'course',
      user?.id
    );
  };

  const clearQR = () => {
    setQrData("");
    setSessionName("");
    setGeneratedQR(false);
  };

  const copyToClipboard = async () => {
    if (qrData) {
      await Clipboard.setString(qrData);
      Alert.alert("Success", "QR code data copied to clipboard!");
      
      // Add notification about copying
      addNotification(
        "QR code data copied to clipboard",
        'general',
        user?.id
      );
    }
  };

  const shareQR = async () => {
    if (qrData) {
      try {
        const result = await Share.share({
          message: `Attendance QR Code for session: ${sessionName}\n\n${qrData}`,
          title: "Attendance QR Code",
        });

        if (result.action === Share.sharedAction) {
          // Add notification about sharing
          addNotification(
            "QR code shared successfully",
            'general',
            user?.id
          );
        }
      } catch (error) {
        Alert.alert("Error", "Could not share QR code");
      }
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <Header title="QR Code Generator" />
      
      <View style={styles.content}>
        <Card style={styles.card}>
          <ThemedText style={styles.sectionTitle}>Create Attendance QR Code</ThemedText>
          
          <Input
            label="Session Name"
            placeholder="e.g., Math 101 Lecture"
            value={sessionName}
            onChangeText={setSessionName}
          />
          
          <View style={styles.buttonRow}>
            <Button
              title="Generate QR"
              onPress={generateQRCode}
              style={styles.generateButton}
            />
            <Button
              title="Clear QR"
              onPress={clearQR}
              variant="outline"
              style={styles.clearButton}
            />
          </View>
        </Card>

        {generatedQR && (
          <Card style={styles.qrContainer}>
            <ThemedText style={styles.qrTitle}>Attendance QR Code</ThemedText>
            <View style={styles.qrWrapper}>
              <QRCode
                value={qrData}
                size={200}
                backgroundColor="white"
                color="black"
              />
            </View>
            
            <View style={styles.qrActions}>
              <Button
                title="Copy Data"
                onPress={copyToClipboard}
                variant="outline"
                style={styles.actionButton}
              />
              <Button
                title="Share QR"
                onPress={shareQR}
                style={styles.actionButton}
              />
            </View>
          </Card>
        )}

        <Card style={styles.instructionsCard}>
          <ThemedText style={styles.instructionsTitle}>Instructions</ThemedText>
          <ThemedText style={styles.instructionText}>
            1. Enter the name of your session/class
          </ThemedText>
          <ThemedText style={styles.instructionText}>
            2. Click "Generate QR" to create an attendance QR code
          </ThemedText>
          <ThemedText style={styles.instructionText}>
            3. Share the QR code with your students
          </ThemedText>
          <ThemedText style={styles.instructionText}>
            4. Students can scan the QR code to record their attendance
          </ThemedText>
        </Card>
      </View>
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
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 16,
  },
  buttonRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 16,
  },
  generateButton: {
    flex: 0.6,
  },
  clearButton: {
    flex: 0.35,
  },
  qrContainer: {
    alignItems: "center",
    padding: 20,
    marginBottom: 16,
  },
  qrTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 16,
  },
  qrWrapper: {
    backgroundColor: "white",
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
  },
  qrActions: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
  },
  actionButton: {
    flex: 0.45,
  },
  instructionsCard: {
    padding: 16,
  },
  instructionsTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 12,
  },
  instructionText: {
    fontSize: 14,
    marginBottom: 8,
    lineHeight: 20,
  },
});

export default TeacherQRScreen;