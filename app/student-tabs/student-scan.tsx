import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Header } from "@/components/ui/header";
import React, { useEffect, useRef, useState } from "react";
import {
  Alert,
  PermissionsAndroid,
  Platform,
  StyleSheet,
  Vibration,
  View
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useAuth } from "../../contexts/AuthContext";
import { useNotifications } from "../../contexts/NotificationContext";

let BarCodeScanner: any = null;

try {
  BarCodeScanner = require('expo-barcode-scanner').BarCodeScanner;
} catch (error) {
  console.warn('Barcode scanner not available:', error);
}

const StudentScanScreen = () => {
  const { user } = useAuth();
  const { addNotification } = useNotifications();
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);
  const [scanned, setScanned] = useState(false);
  const [scanHistory, setScanHistory] = useState<string[]>([]);
  const [scannerAvailable, setScannerAvailable] = useState(!!BarCodeScanner);
  const isScannerLoaded = useRef(false);

  useEffect(() => {
    if (isScannerLoaded.current) return;
    
    const loadScanner = async () => {
      isScannerLoaded.current = true;
      try {
        const { BarCodeScanner: ImportedBarCodeScanner } = await import('expo-barcode-scanner');
        setScannerAvailable(true);
        if (Platform.OS === 'android') {
          const granted = await PermissionsAndroid.request(
            PermissionsAndroid.PERMISSIONS.CAMERA
          );
          setHasPermission(granted === PermissionsAndroid.RESULTS.GRANTED);
        } else {
          const { status } = await ImportedBarCodeScanner.requestPermissionsAsync();
          setHasPermission(status === "granted");
        }
      } catch (error) {
        console.error("Error loading barcode scanner:", error);
        setHasPermission(false);
        setScannerAvailable(false);
      }
    };

    loadScanner();
  }, []);

  const handleBarCodeScanned = ({ type, data }: { type: string; data: string }) => {
    setScanned(true);
    Vibration.vibrate(100); // Vibrate to confirm scan
    
    // Add to scan history
    const newScan = `${data} (${new Date().toLocaleTimeString()})`;
    setScanHistory(prev => [newScan, ...prev.slice(0, 4)]); // Keep only last 5 scans
    
    // Show success message
    Alert.alert(
      "Scan Successful!",
      `Scanned: ${data}`,
      [{ text: "OK", onPress: () => setScanned(false) }]
    );
    
    // Add notification about the scan
    addNotification(
      `Attendance recorded for: ${data}`,
      'session',
      user?.id
    );
  };

  if (hasPermission === null) {
    return (
      <SafeAreaView style={styles.container}>
        <ThemedView style={styles.container}>
          <ThemedText>Requesting camera permission...</ThemedText>
        </ThemedView>
      </SafeAreaView>
    );
  }
  if (hasPermission === false) {
    return (
      <SafeAreaView style={styles.container}>
        <ThemedView style={styles.container}>
          <ThemedText>No access to camera</ThemedText>
          <Button
            title="Request Permission"
            onPress={async () => {
              // Re-request permission
              try {
                if (Platform.OS === 'android') {
                  const granted = await PermissionsAndroid.request(
                    PermissionsAndroid.PERMISSIONS.CAMERA
                  );
                  setHasPermission(granted === PermissionsAndroid.RESULTS.GRANTED);
                } else {
                  const { BarCodeScanner: ImportedBarCodeScanner } = await import('expo-barcode-scanner');
                  const { status } = await ImportedBarCodeScanner.requestPermissionsAsync();
                  setHasPermission(status === "granted");
                }
              } catch (error) {
                console.error("Error requesting permission:", error);
              }
            }}
          />
        </ThemedView>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <Header title="Attendance Scanner" />
      
      <View style={styles.content}>
        <ThemedView style={styles.scannerContainer}>
          {scannerAvailable && BarCodeScanner ? (
            <BarCodeScanner
              onBarCodeScanned={scanned ? undefined : handleBarCodeScanned}
              style={StyleSheet.absoluteFillObject}
            />
          ) : (
            <View style={styles.scannerPlaceholder}>
              <ThemedText style={styles.scannerPlaceholderText}>Scanner unavailable</ThemedText>
            </View>
          )}
          <View style={styles.overlay}>
            <View style={styles.topOverlay} />
            <View style={styles.middleOverlay}>
              <View style={styles.scanFrame} />
            </View>
            <View style={styles.bottomOverlay} />
          </View>
        </ThemedView>

        <View style={styles.infoContainer}>
          <ThemedText style={styles.infoText}>
            Point your camera at the QR code to scan attendance
          </ThemedText>
          
          {scanned && (
            <Card key="scan-status" style={styles.scanStatus}>
              <ThemedText style={styles.scanStatusText}>Scanning...</ThemedText>
            </Card>
          )}
        </View>

        <View style={styles.historyContainer}>
          <ThemedText style={styles.historyTitle}>Recent Scans</ThemedText>
          {scanHistory.length > 0 ? (
            scanHistory.map((scan, index) => (
              <Card key={`scan-${index}`} style={styles.historyItem}>
                <ThemedText style={styles.historyText}>{scan}</ThemedText>
              </Card>
            ))
          ) : (
            <ThemedText key="no-history" style={styles.noHistoryText}>No scans yet</ThemedText>
          )}
        </View>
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
  },
  scannerContainer: {
    flex: 1,
    position: "relative",
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: "space-between",
  },
  topOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
  },
  middleOverlay: {
    flexDirection: "row",
    justifyContent: "center",
  },
  scanFrame: {
    width: 250,
    height: 250,
    borderWidth: 2,
    borderColor: "#075ae0",
    borderRadius: 10,
    backgroundColor: "transparent",
  },
  bottomOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
  },
  scannerPlaceholder: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
  },
  scannerPlaceholderText: {
    fontSize: 18,
    color: '#64748b',
  },
  infoContainer: {
    padding: 16,
    alignItems: "center",
  },
  infoText: {
    textAlign: "center",
    marginBottom: 16,
  },
  scanStatus: {
    padding: 12,
    marginBottom: 16,
  },
  scanStatusText: {
    textAlign: "center",
    fontWeight: "600",
    color: "#075ae0",
  },
  historyContainer: {
    flex: 1,
    padding: 16,
  },
  historyTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 12,
  },
  historyItem: {
    padding: 12,
    marginBottom: 8,
  },
  historyText: {
    fontSize: 14,
  },
  noHistoryText: {
    textAlign: "center",
    color: "#94a3b8",
    fontStyle: "italic",
  },
});

export default StudentScanScreen;