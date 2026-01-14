import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { BottomTabBarProps } from "@react-navigation/bottom-tabs";
import colors from "../theme/colors";

const icons: Record<string, string> = {
  Dashboard: "home-outline",
  Sales: "document-text-outline",
  Projects: "briefcase-outline",
  Purchase: "cart-outline",
};

export default function BottomTabBar({ state, navigation }: BottomTabBarProps) {
  return (
    <View style={{ flexDirection: "row", borderTopWidth: 1, borderColor: colors.border, backgroundColor: "white", paddingVertical: 6 }}>
      {state.routes.map((route, index) => {
        const focused = state.index === index;

        return (
          <TouchableOpacity key={route.key} style={{ flex: 1, alignItems: "center" }} onPress={() => navigation.navigate(route.name)}>
            <Ionicons name={icons[route.name]} size={22} color={focused ? "#2563eb" : "#111827"} />
            <Text style={{ fontSize: 12, color: focused ? "#2563eb" : "#111827", marginTop: 2 }}>
              {route.name}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}
