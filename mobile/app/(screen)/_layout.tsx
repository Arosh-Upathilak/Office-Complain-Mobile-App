import React, { useContext } from "react";
import { Tabs } from "expo-router";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { AppContext } from "@/context/appContext";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Entypo from '@expo/vector-icons/Entypo';

const ScreenLayout = () => {
  const { theme,notificationCount } = useContext(AppContext);
  const insets = useSafeAreaInsets();
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          position: "absolute",
          backgroundColor: theme.background,
          borderTopColor: "#9ba8bd",
          paddingTop: 10,
          paddingBottom: insets.bottom+5,
          height: 60,
        },
        headerTitleStyle:{
          color:theme.text
        },
        tabBarActiveTintColor: "#258cf4",  
        tabBarInactiveTintColor: theme.text, 

      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Dashboard",
          tabBarIcon: ({ color }) => (
            <MaterialIcons name="dashboard" size={30} color={color} />
          ),

          tabBarLabelStyle: {
            fontSize: 12,
          },
        }}
      />
      <Tabs.Screen
        name="announcement"
        options={{
          title: "Announcement",
          tabBarIcon: ({ color }) => (
            <Entypo name="message"  size={30} color={color}/>
          ),
          tabBarLabelStyle: {
            fontSize: 12,
          },
          tabBarBadge: notificationCount> 0 ? notificationCount : undefined ,
        }}
      />

      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          tabBarIcon: ({ color }) => (
            <FontAwesome name="user" size={30} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="(issue)/[id]"
        options={{
          href: null
        }}
      />
    </Tabs>
  );
};

export default ScreenLayout;
