import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import ExploreScreen from "./tabScreens/Explores.screen";
import CampaignScreen from "./tabScreens/Campaign.screen";
import NotificationScreen from "./tabScreens/NotificationScreen";
import ProfileScreen from "./tabScreens/Profile.screen";
import {
  FontAwesome,
  AntDesign,
  MaterialIcons,
  Ionicons,
} from "@expo/vector-icons";
import Colors from "../constants/Colors";
import { View } from "react-native-animatable";
import { Badge } from "react-native-paper";

const Tab = createBottomTabNavigator();

const HomeScreen: React.FC = () => {
  return (
    <Tab.Navigator
      initialRouteName="Explore"
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: Colors.primary,
        tabBarInactiveTintColor: "gray",
      }}
    >
      <Tab.Screen
        name="Explore Campaign"
        component={ExploreScreen}
        options={{
          tabBarIcon: ({ color, size }) => (
            <FontAwesome name="home" color={color} size={size} />
          ),
          headerShown: false,
          headerStyle: {
            backgroundColor: Colors.lightGray,
          },
          tabBarLabel: "Explore",
        }}
      />
      <Tab.Screen
        name="Campaign"
        component={CampaignScreen}
        options={{
          tabBarIcon: ({ color, size }) => (
            <MaterialIcons name="campaign" color={color} size={size} />
          ),
        }}
      />
      <Tab.Screen
        name="Notification"
        component={NotificationScreen}
        options={{
          tabBarIcon: ({ color, size }) => (
            <View>
              <Ionicons name="notifications" color={color} size={size} />
              <View style={{ position: "absolute", top: 0, right: 0 }}>
                <Badge style={{backgroundColor: "#fdc100", color: "#000000"}} size={12}>3</Badge>
              </View>
            </View>
          ),
        }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          headerShown: true,
          tabBarIcon: ({ color, size }) => (
            <FontAwesome name="user" color={color} size={size} />
          ),

          headerStyle: {
            backgroundColor: Colors.lightGray,
          },
          headerTitleAlign: "center",
        }}
      />
    </Tab.Navigator>
  );
};

export default HomeScreen;
