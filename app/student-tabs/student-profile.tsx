import { ThemedText } from "@/components/themed-text";
import { MaterialIcons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { StackNavigationProp } from "@react-navigation/stack";
import React, { useEffect, useState } from "react";
import { Alert, StyleSheet, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useAuth } from "../../contexts/AuthContext";
import { RootStackParamList } from "../../navigation/AppNavigator";

const StudentProfileScreen = () => {
  const { user, savePersonalInfo } = useAuth();
  const [firstName, setFirstName] = useState(user?.firstName || "");
  const [lastName, setLastName] = useState(user?.lastName || "");
  const [email, setEmail] = useState(user?.email || "");
  const [password, setPassword] = useState(user?.password || "");

  useEffect(() => {
    if (user) {
      setFirstName(user.firstName || "");
      setLastName(user.lastName || "");
      setEmail(user.email || "");
      setPassword(user.password || "");
    }
  }, [user]);

  const handleSaveProfile = async () => {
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
      Alert.alert("Success", "Profile updated successfully!");
    } catch (error) {
      console.error("Error updating profile:", error);
      Alert.alert("Error", "Failed to update profile. Please try again.");
    }
  };

  const { logout } = useAuth();
  const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();

  const handleLogout = () => {
    Alert.alert("Logout", "Are you sure you want to logout?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Logout",
        style: "destructive",
        onPress: async () => {
          await logout();
          navigation.reset({
            index: 0,
            routes: [{ name: "Auth" }],
          });
        },
      },
    ]);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.profileCircle}>
        <MaterialIcons name="account-circle" size={70} color="#075ae0" />

        <View style={styles.infoRow}>
          <ThemedText style={styles.infoLabel}>User ID:</ThemedText>
          <ThemedText style={styles.infoValue}>
            {user?.id || "Not set"}
          </ThemedText>
        </View>
        <View style={styles.infoRow}>
          <ThemedText style={styles.infoLabel}>Name:</ThemedText>
          <ThemedText style={styles.infoValue}>
            {user?.firstName} {user?.lastName}
          </ThemedText>
        </View>
        <View style={styles.infoRow}>
          <ThemedText style={styles.infoLabel}>Email:</ThemedText>
          <ThemedText style={styles.infoValue}>
            {user?.email || "Not provided"}
          </ThemedText>
        </View>
        <View style={styles.infoRow}>
          <ThemedText style={styles.infoLabel}>Role:</ThemedText>
          <ThemedText style={styles.infoValue}>
            {user?.role || "Guest"}
          </ThemedText>
        </View>
        {user?.department && (
          <View style={styles.infoRow}>
            <ThemedText style={styles.infoLabel}>Department:</ThemedText>
            <ThemedText style={styles.infoValue}>{user.department}</ThemedText>
          </View>
        )}
        {user?.group && (
          <View style={styles.infoRow}>
            <ThemedText style={styles.infoLabel}>Group:</ThemedText>
            <ThemedText style={styles.infoValue}>Group {user.group}</ThemedText>
          </View>
        )}
      </View>
      <TouchableOpacity
        onPress={handleLogout}
        style={styles.logoutButton}
      ></TouchableOpacity>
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
  profileCircle: {
    alignItems: "center",
    right: -10,
    top: 0,
    marginTop: 32,
  },
  card: {
    marginBottom: 16,
  },
  sectionHeader: {
    marginBottom: 16,
  },
  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  infoLabel: {
    fontWeight: "600",
  },
  infoValue: {
    opacity: 0.8,
  },
  logoutButton: {
    width: "85%",
    height: 40,
    alignSelf: "center",
    marginTop: 8,
    borderWidth: 1,
    borderColor: "#075ae0",
    padding: 10,
    borderRadius: 10,
  },
});

export default StudentProfileScreen;
