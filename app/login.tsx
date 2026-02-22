import { ThemedText } from "@/components/themed-text";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Typography } from "@/constants/theme";
import { useThemeColor } from "@/hooks/use-theme-color";
import {
  FontAwesome,
  MaterialIcons
} from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import {
  Alert,
  FlatList,
  Modal,
  ScrollView,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useAuth } from "../contexts/AuthContext";

const LoginScreen = () => {
  const [userId, setUserId] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<"student" | "teacher" | "guest" | null>(
    null
  );
  const [showRolePicker, setShowRolePicker] = useState(false);
  const { login } = useAuth();
  const navigation = useNavigation();
  const primaryColor = useThemeColor({}, "primary");
  const backgroundColor = useThemeColor({}, "background");
  const { t } = useTranslation();

  // Mock user database
  const mockUsers = {
    "student1": {
      id: "student1",
      firstName: "John",
      lastName: "Doe",
      email: "john.doe@university.edu",
      password: "password123",
      role: "student" as const,
      department: "CS",
      group: "101"
    },
    "student2": {
      id: "student2",
      firstName: "Jane",
      lastName: "Smith",
      email: "jane.smith@university.edu",
      password: "password123",
      role: "student" as const,
      department: "Math",
      group: "201"
    },
    "teacher1": {
      id: "teacher1",
      firstName: "Dr. Alice",
      lastName: "Johnson",
      email: "alice.johnson@university.edu",
      password: "password123",
      role: "teacher" as const,
      department: "CS"
    },
    "teacher2": {
      id: "teacher2",
      firstName: "Prof. Bob",
      lastName: "Williams",
      email: "bob.williams@university.edu",
      password: "password123",
      role: "teacher" as const,
      department: "Physics"
    }
  };

  const handleLogin = async () => {
    if (!userId.trim()) {
      Alert.alert("Error", "Please enter your ID");
      return;
    }

    if (!email.trim()) {
      Alert.alert("Error", "Please enter your email");
      return;
    }

    if (!password.trim()) {
      Alert.alert("Error", "Please enter your password");
      return;
    }

    if (!role) {
      Alert.alert("Error", "Please select your role");
      return;
    }

    try {
      // Check if user exists in mock database
      const userExists = mockUsers[userId as keyof typeof mockUsers];
      
      if (userExists && userExists.password === password && userExists.email === email) {
        // Login successful
        await login(userExists);
      } else {
        // Check if it's a guest login attempt
        if (role === "guest") {
          const mockGuestUser = {
            id: "guest_" + Date.now(),
            firstName: "Guest",
            lastName: "User",
            email,
            password,
            role: "guest" as const
          };
          await login(mockGuestUser);
        } else {
          Alert.alert("Login Error", "Invalid credentials. Please try again.");
          return;
        }
      }
    } catch (error) {
      Alert.alert("Login Error", "Failed to log in. Please try again.");
      console.error(error);
    }
  };

  const handleGuestAccess = () => {
    setRole("guest");
    login({
      id: "guest_user",
      firstName: "Guest",
      lastName: "User",
      email: "guest@example.com",
      password: "guest123",
      role: "guest",
    });
  };

  const getRoleInitial = (roleId: string) => {
    switch (roleId) {
      case "student":
        return "S";
      case "teacher":
        return "T";
      case "guest":
        return "G";
      default:
        return "?";
    }
  };

  const getRoleName = (roleId: string) => {
    switch (roleId) {
      case "student":
        return "Student";
      case "teacher":
        return "Teacher";
      case "guest":
        return "Guest";
      default:
        return "Select Role";
    }
  };

  const selectRole = (roleId: "student" | "teacher" | "guest") => {
    setRole(roleId);
    setShowRolePicker(false);

    // Clear fields when guest is selected
    if (roleId === "guest") {
      setUserId("guest_user");
      setEmail("guest@example.com");
      setPassword("guest123");
    } else {
      setUserId("");
      setEmail("");
      setPassword("");
    }
  };

  const roles = [
    {
      id: "student",
      name: "Student",
      description: "Access student features and courses",
    },
    {
      id: "teacher",
      name: "Teacher",
      description: "Manage classes and student attendance",
    },
    {
      id: "guest",
      name: "Guest",
      description: "Explore app features as visitor",
    },
  ];

  const renderRoleItem = ({
    item,
  }: {
    item: { id: string; name: string; description: string };
  }) => (
    <TouchableOpacity
      style={styles.roleOption}
      onPress={() => selectRole(item.id as "student" | "teacher" | "guest")}
    >
      <View style={styles.roleCircle}>
        <ThemedText style={styles.roleLetter}>{item.name.charAt(0)}</ThemedText>
      </View>
      <View style={styles.roleInfo}>
        <ThemedText style={styles.roleName}>{item.name}</ThemedText>
        <ThemedText style={styles.roleDescription}>
          {item.description}
        </ThemedText>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor }]}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.content}>
          <View style={styles.headerSection}>
            <MaterialIcons name="account-circle" size={100} color="#075ae0" />

            <ThemedText style={[styles.title, { color: "#075ae0" }]}>
              Login
            </ThemedText>
            <ThemedText style={styles.subtitle}>
              Login to your account !
            </ThemedText>
          </View>

          <TextInput
            placeholder="Enter your user ID"
            placeholderTextColor="#64748b"
            value={userId}
            onChangeText={setUserId}
            style={styles.input}
          />

          <TextInput
            placeholder="Enter your email"
            placeholderTextColor="#64748b"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            style={styles.input}
          />

          <TextInput
            placeholder="Enter your password"
            placeholderTextColor="#64748b"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            style={styles.input}
          />

          <TouchableOpacity
            style={styles.roleSelector}
            onPress={() => setShowRolePicker(true)}
          >
            <View style={styles.roleSelectorContent}>
              {role ? (
                <View style={styles.selectedRole}>
                  <View style={styles.roleCircleSmall}>
                    <ThemedText style={styles.roleLetterSmall}>
                      {getRoleInitial(role)}
                    </ThemedText>
                  </View>
                  <ThemedText style={styles.selectedRoleText}>
                    {getRoleName(role)}
                  </ThemedText>
                </View>
              ) : (
                <ThemedText style={styles.placeholderText}>
                  {t("auth.selectRole")}
                </ThemedText>
              )}
              <ThemedText style={styles.dropdownIcon}>
                <FontAwesome name="chevron-down" size={13} color="#075ae0" />
              </ThemedText>
            </View>
          </TouchableOpacity>

          <Button
            title={t("common.login")}
            onPress={handleLogin}
            style={styles.loginButton}
          />

          <View style={styles.divider}>
            <View style={styles.line} />
            <ThemedText style={styles.orText}>OR</ThemedText>
            <View style={styles.line} />
          </View>

          <Button
            title="Continue as Guest"
            onPress={handleGuestAccess}
            variant="outline"
          />
        </View>
      </ScrollView>

      {/* Role Picker Modal */}
      <Modal
        visible={showRolePicker}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setShowRolePicker(false)}
      >
        <TouchableOpacity
          style={styles.modalOverlay}
          onPress={() => setShowRolePicker(false)}
        >
          <View style={styles.modalContainer}>
            <Card style={styles.modalCard}>
              <ThemedText style={styles.modalTitle}>
                Select Your Role
              </ThemedText>
              <FlatList
                data={roles}
                renderItem={renderRoleItem}
                keyExtractor={(item: { id: string }) => item.id}
                showsVerticalScrollIndicator={false}
              />
            </Card>
          </View>
        </TouchableOpacity>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  content: {
    flex: 1,
    justifyContent: "center",
    padding: 24,
    maxWidth: 500,
    width: "100%",
    alignSelf: "center",
  },
  headerSection: {
    alignItems: "center",
    marginBottom: 32,
  },
  title: {
    ...Typography.heading1,
    marginBottom: 8,
  },
  subtitle: {
    opacity: 0.7,
    textAlign: "center",
  },

  input: {
    borderWidth: 1,
    borderColor: "#bbb",
    height: 50,
    borderRadius: 12,
    padding: 12,
    marginBottom: 16,
  },
  roleSection: {
    marginVertical: 24,
  },
  sectionLabel: {
    ...Typography.body,
    fontWeight: "600",
    marginBottom: 16,
    textAlign: "center",
  },
  roleButtons: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 12,
  },
  roleSelector: {
    height: 50,
    justifyContent: "center",
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "#eee",
    borderRadius: 12,
    padding: 12,
    backgroundColor: "#f1f1f1",
  },
  roleSelectorContent: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  selectedRole: {
    flexDirection: "row",
    alignItems: "center",
  },
  roleCircleSmall: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: "#075ae0",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  roleLetterSmall: {
    fontSize: 14,
    fontWeight: "bold",
    color: "white",
  },
  selectedRoleText: {
    fontSize: 16,
    fontWeight: "600",
  },
  placeholderText: {
    fontSize: 16,
    color: "#7a8596",
  },
  dropdownIcon: {
    fontSize: 12,
    color: "#075ae0",
  },
  roleOption: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 16,
    paddingHorizontal: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#e2e8f0",
  },
  roleCircle: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: "#075ae0",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 16,
  },
  roleLetter: {
    fontSize: 20,
    fontWeight: "bold",
    color: "white",
  },
  roleInfo: {
    flex: 1,
  },
  roleName: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 4,
  },
  roleDescription: {
    fontSize: 14,
    color: "#64748b",
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalContainer: {
    width: "90%",
    maxWidth: 400,
  },
  modalCard: {
    maxHeight: 400,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 16,
    textAlign: "center",
  },

  loginButton: {
    marginTop: 8,
    marginBottom: 8,
  },
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 20,
  },
  line: {
    flex: 1,
    height: 1,
    backgroundColor: '#e2e8f0',
  },
  orText: {
    marginHorizontal: 10,
    color: '#64748b',
  }
});

export default LoginScreen;