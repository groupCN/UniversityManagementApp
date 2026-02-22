import { Colors } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { MaterialIcons } from "@expo/vector-icons";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import React from "react";
import TeacherHomeScreen from "../app/teacher-tabs/teacher-home";
import TeacherProfileScreen from "../app/teacher-tabs/teacher-profile";
import TeacherQRScreen from "../app/teacher-tabs/teacher-qr";
import TeacherStudentsScreen from "../app/teacher-tabs/teacher-students";

export type TeacherTabParamList = {
  Home: undefined;
  QR: undefined;
  Students: undefined;
  Profile: undefined;
};

const Tab = createBottomTabNavigator<TeacherTabParamList>();

const TeacherTabNavigator = () => {
  const colorScheme = useColorScheme();
  const activeTintColor = Colors[colorScheme ?? "light"].tint;

  return (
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
        component={TeacherHomeScreen}
        options={{
          title: "Dashboard",
          tabBarIcon: ({ color, size }) => (
            <MaterialIcons name="dashboard" color={color} size={size} />
          ),
        }}
      />
      <Tab.Screen
        name="QR"
        component={TeacherQRScreen}
        options={{
          title: "QR Generator",
          tabBarIcon: ({ color, size }) => (
            <MaterialIcons name="qr-code" color={color} size={size} />
          ),
        }}
      />
      <Tab.Screen
        name="Students"
        component={TeacherStudentsScreen}
        options={{
          title: "Students",
          tabBarIcon: ({ color, size }) => (
            <MaterialIcons name="groups" color={color} size={size} />
          ),
        }}
      />
      <Tab.Screen
        name="Profile"
        component={TeacherProfileScreen}
        options={{
          title: "Profile",
          tabBarIcon: ({ color, size }) => (
            <MaterialIcons name="person" color={color} size={size} />
          ),
        }}
      />
    </Tab.Navigator>
  );
};

export default TeacherTabNavigator;