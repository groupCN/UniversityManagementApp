import { ThemedText } from "@/components/themed-text";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import type { StackNavigationProp } from "@react-navigation/stack";
import React, { useEffect, useState } from "react";
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useAuth } from "../../contexts/AuthContext";
import { useNotifications } from "../../contexts/NotificationContext";
import type { StudentStackParamList } from "../../navigation/StudentTabNavigator";

type StudentHomeScreenNavigationProp = StackNavigationProp<StudentStackParamList>;

const StudentHomeScreen = () => {
  const { user, savePersonalInfo } = useAuth();
  const [firstName, setFirstName] = useState(user?.firstName || "");
  const [lastName, setLastName] = useState(user?.lastName || "");
  const [email, setEmail] = useState(user?.email || "");
  const [password, setPassword] = useState(user?.password || "");
  const { unreadCount, addNotification } = useNotifications();
  const navigation = useNavigation<StudentHomeScreenNavigationProp>();

  useEffect(() => {
    if (user) {
      setFirstName(user.firstName || "");
      setLastName(user.lastName || "");
      setEmail(user.email || "");
      setPassword(user.password || "");
    }
  }, [user]);

  const handleSaveInfo = async () => {
    if (
      !firstName.trim() ||
      !lastName.trim() ||
      !email.trim() ||
      !password.trim()
    ) {
      Alert.alert("Error", "Please fill in all fields");
      return;
    }

    try {
      await savePersonalInfo(firstName, lastName, email, password);
      Alert.alert("Success", "Personal information saved successfully!");
    } catch (error) {
      console.error("Error saving personal info:", error);
      Alert.alert("Error", "Failed to save information. Please try again.");
    }
  };

  const handleViewMap = () => {
    Alert.alert("Campus Map", "Interactive campus map would be displayed here");
  };

  const handleFindBuilding = () => {
    Alert.alert(
      "Building Finder",
      "Building search functionality would be implemented here",
    );
  };

  const handleViewEvents = () => {
    Alert.alert(
      "Campus Events",
      "Upcoming events and activities would be listed here",
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.content}>
        <View style={styles.headerContainer}>
          <MaterialCommunityIcons
            name="magnify"
            size={20}
            color="#075ae0"
            style={styles.icon}
          />

          <TextInput
            placeholder="Search for courses, events, etc."
            placeholderTextColor="#9aa0a6"
            style={styles.searchBar}
          />
          <TouchableOpacity onPress={() => navigation.navigate("Notifications")}>
            <View style={{ position: "relative" }}>
              <Ionicons name="notifications" size={26} color="#075ae0" />

              {unreadCount > 0 && (
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>{unreadCount}</Text>
                </View>
              )}
            </View>
          </TouchableOpacity>
        </View>

        {/* Campus Map Section */}
        <Card style={styles.card}>
          <View style={styles.sectionHeader}>
            <ThemedText type="subtitle">Campus Navigation</ThemedText>
          </View>
          <ThemedText style={styles.sectionDescription}>
            Explore the university campus with our interactive map. Find
            buildings, classrooms, facilities, and services easily.
          </ThemedText>

          <Button
            title="View Campus Map"
            onPress={handleViewMap}
            style={styles.primaryButton}
          />
        </Card>

        <Card style={styles.card}>
          <View style={styles.sectionHeader}>
            <ThemedText type="subtitle">Quick Search</ThemedText>
          </View>

          <View style={styles.searchOptions}>
            <Button
              title="Find Building"
              variant="secondary"
              onPress={handleFindBuilding}
              style={styles.searchButton}
            />
            <Button
              title="Campus Events"
              variant="secondary"
              onPress={handleViewEvents}
              style={styles.searchButton}
            />
          </View>
        </Card>

        <Card style={styles.card}>
          <View style={styles.sectionHeader}>
            <ThemedText type="subtitle">Popular Locations</ThemedText>
          </View>

          <View style={styles.locationsList}>
            <View style={styles.locationItem}>
              <ThemedText style={styles.locationName}>Main Library</ThemedText>
              <ThemedText style={styles.locationInfo}>
                Building A, Floor 2
              </ThemedText>
            </View>
            <View style={styles.locationItem}>
              <ThemedText style={styles.locationName}>
                Student Center
              </ThemedText>
              <ThemedText style={styles.locationInfo}>
                Building B, Ground Floor
              </ThemedText>
            </View>
            <View style={styles.locationItem}>
              <ThemedText style={styles.locationName}>
                Science Building
              </ThemedText>
              <ThemedText style={styles.locationInfo}>
                Building C, All Floors
              </ThemedText>
            </View>
            <View style={styles.locationItem}>
              <ThemedText style={styles.locationName}>Dining Hall</ThemedText>
              <ThemedText style={styles.locationInfo}>
                Building D, Ground Floor
              </ThemedText>
            </View>
          </View>
        </Card>

        <Card style={styles.card}>
          <View style={styles.sectionHeader}>
            <ThemedText type="subtitle">Emergency Services</ThemedText>
          </View>
          <View style={styles.emergencyInfo}>
            <View style={styles.emergencyItem}>
              <ThemedText style={styles.emergencyLabel}>
                Campus Security:
              </ThemedText>
              <ThemedText style={styles.emergencyNumber}>
                (555) 123-4567
              </ThemedText>
            </View>
            <View style={styles.emergencyItem}>
              <ThemedText style={styles.emergencyLabel}>
                Health Center:
              </ThemedText>
              <ThemedText style={styles.emergencyNumber}>
                (555) 123-4568
              </ThemedText>
            </View>
            <View style={styles.emergencyItem}>
              <ThemedText style={styles.emergencyLabel}>Emergency:</ThemedText>
              <ThemedText style={styles.emergencyNumber}>911</ThemedText>
            </View>
          </View>
        </Card>

        <Card style={styles.card}>
          <View style={styles.sectionHeader}>
            <ThemedText type="subtitle">Transportation</ThemedText>
          </View>
          <View style={styles.transportInfo}>
            <ThemedText style={styles.transportItem}>
              • Campus Shuttle: Every 15 minutes
            </ThemedText>
            <ThemedText style={styles.transportItem}>
              • Bike Rentals: Available at Student Center
            </ThemedText>
            <ThemedText style={styles.transportItem}>
              • Parking: Multiple lots available
            </ThemedText>
            <ThemedText style={styles.transportItem}>
              • Public Transit: Bus stop at main entrance
            </ThemedText>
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
  searchBar: {
    backgroundColor: "#fff",
    padding: 12,
    paddingLeft: 40,
    borderWidth: 1,
    borderColor: "#075ae0",
    borderRadius: 50,
    marginBottom: 16,
    height: 45,
    width: "90%",
    paddingRight: 15,
    fontSize: 15,
    elevation: 2,
  },
  headerContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    position: "relative",
    marginBottom: 16,
  },
  icon: {
    position: "absolute",
    top: 12,
    left: 12,
    zIndex: 1,
  },
  badge: {
    position: "absolute",
    right: -6,
    top: -4,
    backgroundColor: "red",
    borderRadius: 10,
    minWidth: 18,
    height: 18,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 4,
  },
  badgeText: {
    color: "white",
    fontSize: 11,
    fontWeight: "bold",
  },
  card: {
    marginBottom: 16,
  },
  sectionHeader: {
    marginBottom: 12,
  },
  sectionDescription: {
    lineHeight: 22,
    marginBottom: 16,
  },
  primaryButton: {
    marginTop: 8,
  },
  searchOptions: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 12,
  },
  searchButton: {
    flex: 1,
  },
  locationsList: {
    marginTop: 8,
  },
  locationItem: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#e2e8f0",
  },
  locationName: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 4,
  },
  locationInfo: {
    fontSize: 14,
    opacity: 0.7,
  },
  emergencyInfo: {
    marginTop: 8,
  },
  emergencyItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 8,
  },
  emergencyLabel: {
    fontWeight: "600",
  },
  emergencyNumber: {
    fontWeight: "700",
    color: "#ef4444",
  },
  transportInfo: {
    marginTop: 8,
  },
  transportItem: {
    marginBottom: 8,
    lineHeight: 20,
  },
});

export default StudentHomeScreen;