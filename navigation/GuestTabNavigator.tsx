import { Colors } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { MaterialIcons } from "@expo/vector-icons";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import React from "react";
import GuestHomeScreen from "../app/guest-tabs/guest-home";
import GuestProfileScreen from "../app/guest-tabs/guest-profile";
import GuestResourcesScreen from "../app/guest-tabs/guest-resources";

export type GuestTabParamList = {
  Home: undefined;
  Resources: undefined;
  Profile: undefined;
};

const Tab = createBottomTabNavigator<GuestTabParamList>();

const GuestTabNavigator = () => {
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
        component={GuestHomeScreen}
        options={{
          title: "Home",
          tabBarIcon: ({ color, size }) => (
            <MaterialIcons name="home" color={color} size={size} />
          ),
        }}
      />
      <Tab.Screen
        name="Resources"
        component={GuestResourcesScreen}
        options={{
          title: "Resources",
          tabBarIcon: ({ color, size }) => (
            <MaterialIcons name="book" color={color} size={size} />
          ),
        }}
      />
      <Tab.Screen
        name="Profile"
        component={GuestProfileScreen}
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

export default GuestTabNavigator;