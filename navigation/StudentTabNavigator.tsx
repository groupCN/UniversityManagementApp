import { Colors } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { MaterialIcons } from "@expo/vector-icons";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createStackNavigator } from "@react-navigation/stack";
import React from "react";
import NotificationsScreen from "../app/notifications";
import StudentHomeScreen from "../app/student-tabs/student-home";
import StudentProfileScreen from "../app/student-tabs/student-profile";
import StudentScanScreen from "../app/student-tabs/student-scan";
import StudentScheduleScreen from "../app/student-tabs/student-schedule";

export type StudentTabParamList = {
  Home: undefined;
  Scan: undefined;
  Schedule: undefined;
  Profile: undefined;
};

export type StudentStackParamList = {
  MainTabs: undefined;
  Notifications: undefined;
};

const Tab = createBottomTabNavigator<StudentTabParamList>();
const Stack = createStackNavigator<StudentStackParamList>();

const StudentTabNavigator = () => {
  const colorScheme = useColorScheme();
  const activeTintColor = Colors[colorScheme ?? "light"].tint;

  const MainTabs = () => (
    <Tab.Navigator
      screenOptions={{
        tabBarActiveTintColor: activeTintColor,
        headerShown: false,
        tabBarStyle: {
          height: 80,
          paddingBottom: 20,
        },
      }}
    >
      <Tab.Screen
        name="Home"
        component={StudentHomeScreen}
        options={{
          tabBarIcon: ({ color, size }) => (
            <MaterialIcons name="home" color={color} size={size} />
          ),
        }}
      />
      <Tab.Screen
        name="Scan"
        component={StudentScanScreen}
        options={{
          tabBarIcon: ({ color, size }) => (
            <MaterialIcons name="qr-code-scanner" color={color} size={size} />
          ),
        }}
      />
      <Tab.Screen
        name="Schedule"
        component={StudentScheduleScreen}
        options={{
          tabBarIcon: ({ color, size }) => (
            <MaterialIcons name="schedule" color={color} size={size} />
          ),
        }}
      />
      <Tab.Screen
        name="Profile"
        component={StudentProfileScreen}
        options={{
          tabBarIcon: ({ color, size }) => (
            <MaterialIcons name="person" color={color} size={size} />
          ),
        }}
      />
    </Tab.Navigator>
  );

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="MainTabs" component={MainTabs} />
      <Stack.Screen name="Notifications" component={NotificationsScreen} />
    </Stack.Navigator>
  );
};

export default StudentTabNavigator;